'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

async function checkAdminAccess() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return false;
  
  const adminEmails = (process.env.ADMIN_EMAILS || '').split(',').map(e => e.trim().toLowerCase())
  return adminEmails.includes(user.email?.toLowerCase() || '')
}

async function handleImageUpload(supabase: any, formData: FormData): Promise<string | { error: string }> {
  let image_url = formData.get('imageUrl') as string;
  const imageFile = formData.get('imageFile') as File | null;

  console.log('--- UPLOAD DEBUG ---');
  console.log('imageFile type:', typeof imageFile);
  if (imageFile) {
    console.log('imageFile name:', imageFile.name);
    console.log('imageFile size:', imageFile.size);
    console.log('imageFile type property:', imageFile.type);
  }

  if (imageFile && typeof imageFile === 'object' && imageFile.name && imageFile.size > 0) {
    const fileExt = imageFile.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
    
    console.log('--- STORAGE UPLOAD ---');
    console.log('Uploading file as:', fileName);
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(fileName, imageFile);
    
    console.log('Upload data:', JSON.stringify(uploadData));
    console.log('Upload error:', JSON.stringify(uploadError));
      
    if (uploadError) {
      console.log('UPLOAD FAILED:', uploadError.message);
      return { error: `Image upload failed: ${uploadError.message}` };
    }
    
    const { data: publicUrlData } = supabase.storage
      .from('product-images')
      .getPublicUrl(fileName);
    
    console.log('Public URL:', publicUrlData.publicUrl);
      
    image_url = publicUrlData.publicUrl;
  }
  console.log('--- FINAL image_url being saved:', image_url, '---');
  return image_url;
}

function generateSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

export async function createProduct(formData: FormData) {
  const isAdmin = await checkAdminAccess()
  if (!isAdmin) return { error: 'Unauthorized' }

  const supabase = await createClient()
  
  const uploadResult = await handleImageUpload(supabase, formData);
  if (typeof uploadResult === 'object' && 'error' in uploadResult) {
    return uploadResult;
  }
  
  const name = formData.get('name') as string;
  const productData = {
    name: name,
    slug: generateSlug(name),
    description: formData.get('description') as string,
    price: parseFloat(formData.get('price') as string),
    category_id: formData.get('category_id') as string,
    image_url: uploadResult as string,
  }

  const { data, error } = await supabase
    .from('products')
    .insert([productData])
    .select()

  if (error || !data || data.length === 0) {
    return { error: error?.message || 'Database permission error. Please run the RLS policies script.' }
  }

  revalidatePath('/admin/products')
  revalidatePath('/shop')
  redirect('/admin/products')
}

export async function updateProduct(id: string, formData: FormData) {
  const isAdmin = await checkAdminAccess()
  if (!isAdmin) return { error: 'Unauthorized' }

  const supabase = await createClient()
  
  const uploadResult = await handleImageUpload(supabase, formData);
  if (typeof uploadResult === 'object' && 'error' in uploadResult) {
    return uploadResult;
  }
  
  const name = formData.get('name') as string;
  const productData = {
    name: name,
    slug: generateSlug(name),
    description: formData.get('description') as string,
    price: parseFloat(formData.get('price') as string),
    category_id: formData.get('category_id') as string,
    image_url: uploadResult as string,
  }

  const { data, error } = await supabase
    .from('products')
    .update(productData)
    .eq('id', id)
    .select()

  if (error || !data || data.length === 0) {
    return { error: error?.message || 'Database permission error. Please run the RLS policies script.' }
  }

  revalidatePath('/admin/products')
  revalidatePath('/shop')
  revalidatePath(`/product/${id}`)
  redirect('/admin/products')
}

export async function deleteProduct(id: string): Promise<void> {
  const isAdmin = await checkAdminAccess()
  if (!isAdmin) {
    console.error("Unauthorized attempt to delete product")
    return
  }

  const supabase = await createClient()
  
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)

  if (error) {
    console.error("Error deleting product:", error)
    return
  }

  revalidatePath('/admin/products')
  revalidatePath('/shop')
}

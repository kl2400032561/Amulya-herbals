'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { createProduct, updateProduct } from '@/app/admin/products/actions'
import { useRouter } from 'next/navigation'

interface ProductFormProps {
  initialData?: {
    id: string
    name: string
    description: string
    price: number
    category_id: string
    image_url: string
  }
}

export function ProductForm({ initialData }: ProductFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  
  const isEditing = !!initialData

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    
    let result;
    if (isEditing) {
      result = await updateProduct(initialData.id, formData)
    } else {
      result = await createProduct(formData)
    }

    // Since our actions redirect on success, we only handle errors here.
    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <form action={handleSubmit} className="space-y-6 max-w-2xl bg-white p-8 rounded-xl shadow-sm border border-gray-100">
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
          <input
            type="text"
            name="name"
            defaultValue={initialData?.name}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none"
            placeholder="e.g. Bringaraj Hair Oil"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Price (Rs.)</label>
          <input
            type="number"
            name="price"
            step="0.01"
            min="0"
            defaultValue={initialData?.price}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none"
            placeholder="29.99"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            name="category_id"
            defaultValue={initialData?.category_id || '11111111-1111-1111-1111-111111111111'}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none bg-white"
          >
            <option value="11111111-1111-1111-1111-111111111111">Hair Care</option>
            <option value="22222222-2222-2222-2222-222222222222">Skin Care</option>
            <option value="33333333-3333-3333-3333-333333333333">Wellness</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
          
          {initialData?.image_url && (
            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-2">Current Image:</p>
              <img src={initialData.image_url} alt="Current" className="h-32 w-32 object-cover rounded-lg border border-gray-200 shadow-sm" />
            </div>
          )}
          
          <input type="hidden" name="imageUrl" value={initialData?.image_url || ''} />
          
          <input
            type="file"
            name="imageFile"
            accept="image/*"
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--color-primary)] file:text-white hover:file:bg-opacity-90 transition-colors cursor-pointer"
          />
          <p className="text-xs text-gray-500 mt-2">Upload a high-quality product image. JPEG, PNG, or WebP.</p>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            name="description"
            rows={5}
            defaultValue={initialData?.description}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none resize-y"
            placeholder="Detailed description of the product benefits and ingredients..."
          />
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-4 border-t border-gray-100">
        <button
          type="button"
          onClick={() => router.push('/admin/products')}
          className="px-6 py-3 text-gray-600 hover:bg-gray-50 font-medium rounded-lg transition-colors"
        >
          Cancel
        </button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : isEditing ? 'Update Product' : 'Create Product'}
        </Button>
      </div>
    </form>
  )
}

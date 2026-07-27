import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import Image from 'next/image'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { deleteProduct } from './actions'

export const metadata = {
  title: 'Manage Products | Amulya Herbals Admin',
}

export default async function AdminProductsPage() {
  const supabase = await createClient()
  
  const { data: products, error } = await supabase
    .from('products')
    .select(`
      *,
      categories (
        name
      )
    `)
    .order('name', { ascending: true })

  if (error) {
    console.error("Error fetching products:", error)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-500 mt-2">Manage your store inventory.</p>
        </div>
        <Link 
          href="/admin/products/new"
          className="flex items-center gap-2 bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors font-medium"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {(!products || products.length === 0) ? (
          <div className="p-12 text-center text-gray-500">
            <p>No products found. Add your first product!</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 font-semibold text-gray-600 text-sm uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 font-semibold text-gray-600 text-sm uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 font-semibold text-gray-600 text-sm uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 font-semibold text-gray-600 text-sm uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 relative rounded overflow-hidden bg-gray-100 shrink-0">
                        <Image 
                          src={product.image_url || '/images/products/placeholder.jpg'}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="font-medium text-gray-900 line-clamp-2">{product.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600 capitalize">
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-medium">
                      {product.categories?.name || 'Uncategorized'}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-[var(--color-primary)]">
                    Rs. {product.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link 
                        href={`/admin/products/${product.id}`}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <form action={deleteProduct.bind(null, product.id)}>
                        <button 
                          type="submit"
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

import { ProductForm } from '@/components/admin/ProductForm'

export const metadata = {
  title: 'Add New Product | Amulya Herbals Admin',
}

export default function NewProductPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Add New Product</h1>
        <p className="text-gray-500 mt-2">Create a new product for your store.</p>
      </div>

      <ProductForm />
    </div>
  )
}

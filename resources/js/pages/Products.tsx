import { useForm } from '@inertiajs/react'
import { useState } from 'react'
import { router } from '@inertiajs/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export default function Products({ products }: any) {
  const [editingId, setEditingId] = useState<number | null>(null)

  const { data, setData, post, put, delete: destroy, reset } = useForm({
    name: '',
    price: ''
  })

  const submit = (e: any) => {
    e.preventDefault()

    if (editingId) {
      put(`/products/${editingId}`, {
        onSuccess: () => {
          reset()
          setEditingId(null)
        }
      })
    } else {
      post('/products', {
        onSuccess: () => reset()
      })
    }
  }

  const editProduct = (product: any) => {
    setEditingId(product.id)
    setData({
      name: product.name,
      price: product.price
    })
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">

      {/* FORM */}
      <form onSubmit={submit} className="space-y-3 mb-6">
        <Input
          placeholder="NAME"
          value={data.name}
          onChange={e => setData('name', e.target.value)}
        />

        <Input
          placeholder="PRICE"
          value={data.price}
          onChange={e => setData('price', e.target.value)}
        />

        <Button type="submit">
          {editingId ? 'Update' : 'Add'}
        </Button>
      </form>

      {/* TABLE */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {products.map((p: any) => (
            <TableRow key={p.id}>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.price}</TableCell>

              <TableCell className="space-x-2">
                <Button size="sm" onClick={() => editProduct(p)}>
                  Edit
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => router.delete(`/products/${p.id}`)}
                >
                  Delete
                </Button>
              </TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>

    </div>
  )
}
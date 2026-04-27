import { useEffect, useState } from 'react'
import { PropertyCard } from './PropertyCard'
import { supabase } from '../lib/supabase'
import type { Property } from './PropertyCard'

export function PropertyGrid() {
  const [items, setItems] = useState<Property[]>([])

  useEffect(() => {
    let mounted = true

    const fetchProperties = async () => {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Failed to fetch properties:', error.message)
        return
      }
      if (!mounted) return

      const mapped: Property[] = (data ?? []).map((row) => ({
        id: String(row.id),
        nama: row.nama ?? row.judul ?? 'Properti',
        alamat: row.alamat ?? '-',
        harga: row.harga ?? 0,
        foto_urls: Array.isArray(row.foto_urls) ? row.foto_urls : [],
      }))

      setItems(mapped)
    }

    void fetchProperties()
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((p) => (
        <PropertyCard key={p.id} property={p} />
      ))}
    </div>
  )
}


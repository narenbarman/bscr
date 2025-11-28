'use client'

import { useState, useEffect } from 'react'
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native'
import Navigation from '../../components/Navigation'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Customer = {
  id: number
  name: string
  email?: string
  phone?: string
  created_at: string
}

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetch('/api/customers')
      .then(res => res.json())
      .then(data => {
        setCustomers(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching customers:', error)
        setLoading(false)
      })
  }, [])

  return (
    <View>
      <Navigation />
      <View style={styles.container}>
        <Text style={styles.title}>Customers</Text>
        <Link href="/customers/add" passHref>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>Add Customer</Text>
          </TouchableOpacity>
        </Link>
        <FlatList
          data={customers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => router.push(`/customers/${item.id}`)}
            >
              <Text style={styles.name}>{item.name}</Text>
              {item.email && <Text>Email: {item.email}</Text>}
              {item.phone && <Text>Phone: {item.phone}</Text>}
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  addButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
})
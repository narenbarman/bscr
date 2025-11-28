'use client'

import { useState, useEffect } from 'react'
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native'
import Navigation from '../components/Navigation'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Customer = {
  id: number
  name: string
  email?: string
  phone?: string
  created_at: string
}

type Credit = {
  id: number
  customer_id: number
  amount: number
  description?: string
  date: string
}

export default function Home() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [credits, setCredits] = useState<Credit[]>([])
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

    fetch('/api/credits')
      .then(res => res.json())
      .then(data => {
        setCredits(data)
        console.log('Credits loaded:', data.length, 'items')
      })
      .catch(error => console.error('Error fetching credits:', error))
  }, [])

  const getTotalCreditsForCustomer = (customerId: number) => {
    return credits
      .filter(credit => credit.customer_id === customerId)
      .reduce((sum, credit) => sum + Number(credit.amount), 0)
  }

  return (
    <View>
      <Navigation />
      <View style={styles.container}>
        
        <Link href="/customers/add" passHref>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>Add Customer</Text>
          </TouchableOpacity>
        </Link>

        <FlatList
          data={customers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => {
            const totalCredits = getTotalCreditsForCustomer(item.id)
            
            return (
              <TouchableOpacity
                style={styles.item}
                onPress={() => router.push(`/customers/${item.id}`)}
              >
                
                <Text style={styles.name}>{item.name}</Text>
                
                <Text style={[styles.credits, totalCredits >= 0 ? 
                  styles.positiveCredits : styles.negativeCredits]}> 
                  ₹{totalCredits.toFixed(2)}</Text>
                {item.email && <Text>Email: {item.email}</Text>}
                {item.phone && <Text>Phone: {item.phone}</Text>}
                
              </TouchableOpacity>
            )
          }}
          ListEmptyComponent={<Text style={styles.empty}>No customers yet. Add your first customer!</Text>}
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
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  addButton: {
    backgroundColor: '#28a745',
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
    marginBottom: 5,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    marginVertical: 20,
  },
  credits: {
    fontSize: 18,
    color: '#28a745',
    fontWeight: 'bold',
    textAlign: 'right',
  },
  negativeCredits: {
    color: 'red',
  },
  positiveCredits: {
    color: 'green',
  },
})
'use client'

import { useState, useEffect } from 'react'
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import Navigation from '../../../components/Navigation'
import { useParams, useRouter } from 'next/navigation'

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

export default function CustomerDetail() {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [credits, setCredits] = useState<Credit[]>([])
  const [loading, setLoading] = useState(true)
  const params = useParams()
  const router = useRouter()
  const customerId = params.id as string

  useEffect(() => {
    if (!customerId) return

    // Fetch customer details
    fetch(`/api/customers/${customerId}`)
      .then(res => res.json())
      .then(data => {
        setCustomer(data)
      })
      .catch(error => {
        console.error('Error fetching customer:', error)
      })

    // Fetch customer credits
    fetch('/api/credits')
      .then(res => res.json())
      .then(data => {
        const customerCredits = data.filter((credit: Credit) =>
          credit.customer_id === parseInt(customerId)).sort((a: Credit, b: Credit) =>
            new Date(a.date).getTime() - new Date(b.date).getTime()); // Sort oldest first
        setCredits(customerCredits)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching credits:', error)
        setLoading(false)
      })
  }, [customerId])

  const totalCredits = credits.reduce((sum, credit) => sum + credit.amount, 0)

  if (loading) {
    return (
      <View>
        <Navigation />
        <View style={styles.container}>
          <Text>Loading...</Text>
        </View>
      </View>
    )
  }

  if (!customer) {
    return (
      <View>
        <Navigation />
        <View style={styles.container}>
          <Text>Customer not found</Text>
          <TouchableOpacity style={styles.backButton} onPress={() => router.push('/customers')}>
            <Text style={styles.backButtonText}>Back to Customers</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  return (
    <View>
      <Navigation />
      
        <TouchableOpacity style={styles.backButton} onPress={() => router.push('/customers')}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
          <Text style={styles.title}>{customer.name}</Text>
        <View style={styles.transactionList}>
          <Text style={styles.sectionTitle}>Transaction History</Text>
          <FlatList
            data={credits}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
            <View style={styles.transactionItem}>
              <View style={styles.transactionHeader}>
                <Text style={[styles.amount, item.amount > 0 ? styles.positiveAmount : styles.negativeAmount]}>₹{item.amount.toFixed(2)}</Text>
                <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
              </View>
              {item.description && (
                <Text style={styles.description}>{item.description}</Text>
              )}
            </View>
          )}
          ListEmptyComponent={<Text style={styles.empty}>No transactions yet</Text>}
          scrollEnabled={true}
        />
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.addCreditButton}
            onPress={() => router.push(`/customers/${customerId}/add-credit`)}
          >
            <Text style={styles.addCreditButtonText}>Add Credit</Text>
          </TouchableOpacity>
          <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Credit Summary</Text>
          <Text style={[styles.totalAmount, totalCredits > 0 ? styles.positiveAmount : styles.negativeAmount]}> ₹{totalCredits.toFixed(2)}</Text>
          <Text style={styles.transactionCount}>{credits.length} transactions</Text>
        </View>
          <TouchableOpacity
            style={styles.makePaymentButton}
            onPress={() => router.push(`/customers/${customerId}/make-payment`)}
          >
            <Text style={styles.makePaymentButtonText}>Make Payment</Text>
          </TouchableOpacity>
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
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  customerInfo: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 16,
    marginBottom: 5,
  },
  summary: {
    backgroundColor: 'none',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
    flex:1,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#28a745',
    marginBottom: 5,
  },
  transactionCount: {
    fontSize: 14,
    color: '#666',
  },
  actions: {
    marginBottom: 20,
    alignContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  addButton: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    width:300,
  },
  addCreditButton: {
    backgroundColor: '#e7280fff',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    width:'30%',
  },
  makePaymentButton: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    width:'30%',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addCreditButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  makePaymentButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  transactionItem: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  positiveAmount: {
    color: 'green',    
  },
  negativeAmount: {
    color: 'red',
  },
  date: {
    fontSize: 14,
    color: '#666',
  },
  description: {
    fontSize: 14,
    color: '#333',
  },
  empty: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    marginVertical: 20,
  },
  backButton: {
    backgroundColor: 'none',
    padding: 12,
    borderRadius: 5,
    alignItems:'flex-start', //'center',
    marginTop: 'auto',
  },
  backButtonText: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
    textDecorationColor: 'black',
    textDecorationLine: 'underline',
    textDecorationStyle: 'solid',
  },
  transactionList: {
    height: 400,
    overflow: 'scroll',
  },

})
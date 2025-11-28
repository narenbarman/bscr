'use client'

import { useState, useEffect } from 'react'
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import Navigation from '../../../../components/Navigation'
import { useParams, useRouter } from 'next/navigation'

type Customer = {
  id: number
  name: string
  email?: string
  phone?: string
}

type Credit = {
  id: number
  customer_id: number
  amount: number
  description?: string
  date: string
}

export default function MakePayment() {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [credits, setCredits] = useState<Credit[]>([])
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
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
        const customerCredits = data.filter((credit: Credit) => credit.customer_id === parseInt(customerId))
        setCredits(customerCredits)
      })
      .catch(error => {
        console.error('Error fetching credits:', error)
      })
  }, [customerId])

  const totalCredits = credits.reduce((sum, credit) => sum + credit.amount, 0)

  const handleMakePayment = async () => {
    const amountNum = parseFloat(amount)
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      setMessage('Please enter a valid payment amount')
      return
    }

    //if (amountNum > totalCredits) {
      //setMessage('Payment amount cannot exceed current credit balance')
      //return
    //}  

    setLoading(true)
    setMessage('')
    try {
      const response = await fetch('/api/credits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer_id: parseInt(customerId),
          amount: -amountNum, // Negative amount for payment deduction
          description: description.trim() || null,
        }),
      })

      if (response.ok) {
        setMessage('Credit added successfully!')
        setTimeout(() => router.push(`/customers/${customerId}`), 1000)
      } else {
        setMessage('Failed to add credit')
      }
    } catch (error) {
      console.error('Error processing credit:', error)
      setMessage('Error processing credit')
    } finally {
      setLoading(false)
    }
  }

  if (!customer) {
    return (
      <View>
        <Navigation />
        <View style={styles.container}>
          <Text>Loading customer details...</Text>
        </View>
      </View>
    )
  }

  return (
    <View>
      <Navigation />
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Add credit for {customer.name}</Text>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Current Credit Balance</Text>
          <Text style={styles.totalAmount}>₹{totalCredits.toFixed(2)}</Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Amount (₹)"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Description (optional)"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder={`BARMAN STORE:Credit of ₹${amount} added. Your balance is 
          ₹${(totalCredits - parseFloat(amount || '0')).toFixed(2)}.Thank you!`} 
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleMakePayment}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Adding...' : 'Add Credit'}
          </Text>
        </TouchableOpacity>

        {message && (
          <Text style={[styles.message, message.includes('successfully') ? styles.successMessage : styles.errorMessage]}>
            {message}
          </Text>
        )}

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push(`/customers/${customerId}`)}
        >
          <Text style={styles.backButtonText}>Back to Customer</Text>
        </TouchableOpacity>
      </ScrollView>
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
    textAlign: 'center',
  },
  customerInfo: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  customerName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  summary: {
    backgroundColor: '#e9ecef',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#28a745',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 15,
    borderRadius: 5,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: 'red',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonDisabled: {
    backgroundColor: '#6c757d',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  message: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 15,
  },
  successMessage: {
    color: '#28a745',
  },
  errorMessage: {
    color: '#dc3545',
  },
  backButton: {
    backgroundColor: '#6c757d',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
  },
})
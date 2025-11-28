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
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [totalCredits, setTotalCredits] = useState(0)
  const params = useParams()
  const router = useRouter()
  const customerId = params.id as string
  //const mesg = [mesg,setmesg] = useState('')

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
        const total = customerCredits.reduce((sum: number, credit: Credit) => sum + credit.amount, 0)
        setTotalCredits(total)
      })
      .catch(error => {
        console.error('Error fetching credits:', error)
      })
  }, [customerId])

  const handleMakePayment = async () => {
    const amountNum = parseFloat(amount)
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      setMessage('Please enter a valid amount')
      return
    }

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
          amount: amountNum,
          description: description.trim() || null,
        }),
      })
      

      if (response.ok) {
        setMessage('Payment made successfully!')
        setTimeout(() => router.push(`/customers/${customerId}`), 1000)
      } else {
        setMessage('Failed to make payment')
      }
    } catch (error) {
      console.error('Error making payment:', error)
      setMessage('Error making payment')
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
        <Text style={styles.title}>Make Payment for {customer.name}</Text>

        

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
          placeholder={`BARMAN STORE: Payment of ₹${amount} received. Your balance is 
          ₹${(totalCredits + parseFloat(amount || '0')).toFixed(2)}. Thank You`}   //i want to generate an sms for the updated credit information here
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleMakePayment}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Adding...' : 'Make Payment'}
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
    backgroundColor: '#28a745',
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
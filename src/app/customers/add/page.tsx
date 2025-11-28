'use client'

import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import Navigation from '../../../components/Navigation'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function AddCustomer() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const router = useRouter()

  const handleAdd = async () => {
    if (!name.trim()) {
      setMessage('Please enter a customer name')
      return
    }

    setLoading(true)
    setMessage('')
    try {
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: name.trim(), email: email.trim() || null, phone: phone.trim() || null }),
      })

      if (response.ok) {
        setMessage('Customer added successfully!')
        setTimeout(() => router.push('/customers'), 1000)
      } else {
        setMessage('Failed to add customer')
      }
    } catch (error) {
      console.error('Error adding customer:', error)
      setMessage('Error adding customer')
    } finally {
      setLoading(false)
    }
  }

  return (
    <View>
      <Navigation />
      <View style={styles.container}>
        <Text style={styles.title}>Add Customer</Text>
        <TextInput
          style={styles.input}
          placeholder="Customer Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Email (optional)"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Phone (optional)"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        
        <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={handleAdd} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Adding...' : 'Add Customer'}</Text>
        </TouchableOpacity>
        {message && <Text style={styles.message}>{message}</Text>}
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  message: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 16,
  },
})
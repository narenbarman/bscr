'use client'

import { useState, useEffect } from 'react'
import { View, Text, FlatList, StyleSheet } from 'react-native'
import Navigation from '../../components/Navigation'

type Credit = {
  id: number
  customer_id: number
  amount: number
  description?: string
  date: string
  customer_name: string
}

export default function Credits() {
  const [credits, setCredits] = useState<Credit[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/credits')
      .then(res => res.json())
      .then(data => {
        setCredits(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching credits:', error)
        setLoading(false)
      })
  }, [])
  const totalCredits = credits.reduce((sum, credit) => sum + credit.amount, 0)

  return (
    <View>
      <Navigation />
      <View style={styles.container}>
        <Text style={styles.title}>Credit Transactions</Text>

        <View style={styles.summary}>
          <Text style={styles.totalAmount}>Total Credits: ${totalCredits.toFixed(2)}</Text>
          <Text style={styles.transactionCount}>{credits.length} transactions</Text>
        </View>

        <FlatList
          data={credits}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.customer}>{item.customer_name}</Text>
              <Text style={styles.amount}>${item.amount}</Text>
              {item.description && <Text>Description: {item.description}</Text>}
              <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
            </View>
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
  summary: {
    backgroundColor: '#e9ecef',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#28a745',
    marginBottom: 5,
  },
  transactionCount: {
    fontSize: 14,
    color: '#666',
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  customer: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  amount: {
    fontSize: 18,
    color: 'green',
  },
  date: {
    fontSize: 12,
    color: '#666',
  },
})
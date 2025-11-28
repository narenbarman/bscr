import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import Link from 'next/link'

export default function Navigation() {
  return (
    <View style={styles.nav}>
      <Link href="/" passHref>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.logo}>🏪 BARMAN STORE</Text>
        </TouchableOpacity>
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#f0f0f0',
  },
  button: {
    padding: 10,
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
  },
})
import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Welcome 👋</Text>

      <Button title="Apply for Loan" onPress={() => router.push('/apply')} />
      <Button title="Loan Options" onPress={() => router.push('/loan-options')} />
      <Button title="Documents" onPress={() => router.push('/documents')} />
      <Button title="Track Status" onPress={() => router.push('/status')} />
      {/* <Button title="Profile" onPress={() => router.push('/profile')} />
      <Button title="Support" onPress={() => router.push('/support')} /> */}
    </View>
  );
}
import { Text, View, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { generateKeys } from 'react-native-rgb';
import { Interfaces } from 'react-native-rgb';

export default function App() {
  const [mnemonic, setMnemonic] = useState<string>('');

  useEffect(() => {
    async function run() {
      try {
        const result = await generateKeys(Interfaces.BitcoinNetwork.TESTNET4);
        setMnemonic(result.mnemonic);
      } catch (e) {
        setMnemonic('Error generating keys');
      }
    }

    void run();
  }, []);

  return (
    <View style={styles.container}>
      <Text>Result: {mnemonic}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

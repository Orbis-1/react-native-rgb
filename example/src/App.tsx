import { Text, View, StyleSheet, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import {
  generateKeys,
  Wallet,
  BitcoinNetwork,
  AssetSchema,
} from 'react-native-rgb';

export default function App() {
  const [status, setStatus] = useState<string>('Initializing...');
  const [mnemonic, setMnemonic] = useState<string>('');

  useEffect(() => {
    async function run() {
      try {
        setStatus('Generating keys...');
        const keys = await generateKeys(BitcoinNetwork.TESTNET4);
        console.log('keys', keys);
        setMnemonic(keys.mnemonic);
        setStatus(
          `Keys generated. Mnemonic: ${keys.mnemonic.substring(0, 20)}...`
        );

        setStatus('Creating wallet...');
        const wallet = new Wallet(keys, {
          network: BitcoinNetwork.TESTNET4,
        });

        setStatus('Going online...');
        await wallet.goOnline('ssl://electrum.iriswallet.com:50053', false);

        setStatus('Fetching balance...');
        const btcBalance = await wallet.getBtcBalance(false);
        console.log('btcBalance', btcBalance);
        const address = await wallet.getAddress();
        console.log('address', address);
        const listAssets = await wallet.listAssets([
          AssetSchema.NIA,
          AssetSchema.UDA,
          AssetSchema.CFA,
          AssetSchema.IFA,
        ]);
        console.log('listAssets', listAssets);
        setStatus('Success! Wallet operations completed.');
      } catch (e) {
        const errorMessage = e instanceof Error ? e.message : String(e);
        setStatus(`Error: ${errorMessage}`);
        console.error('Wallet error:', e);
      }
    }

    run().catch((err) => console.error('Failed to run:', err));
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>RGB Wallet Example</Text>
        <Text style={styles.status}>Status: {status}</Text>
        {mnemonic ? (
          <Text style={styles.mnemonic}>
            Mnemonic: {mnemonic.substring(0, 30)}...
          </Text>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  status: {
    fontSize: 16,
    marginBottom: 10,
    color: '#666',
    textAlign: 'center',
  },
  mnemonic: {
    fontSize: 12,
    marginBottom: 10,
    color: '#888',
    fontFamily: 'monospace',
  },
  balance: {
    fontSize: 14,
    marginTop: 20,
    color: '#333',
    fontFamily: 'monospace',
    textAlign: 'left',
  },
});

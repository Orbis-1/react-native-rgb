import Rgb from './NativeRgb';
import * as Interfaces from './Interfaces';
import { Wallet } from './Wallet';

export * from './Interfaces';
export * from './Wallet';

export { Interfaces, Wallet };

/**
 * Generates new keys for a wallet.
 * @param bitcoinNetwork - The Bitcoin network to use (MAINNET, TESTNET, TESTNET4, REGTEST, SIGNET)
 * @returns Promise resolving to Keys containing mnemonic, xpub, accountXpubVanilla, accountXpubColored, and masterFingerprint
 */
export async function generateKeys(
  bitcoinNetwork: Interfaces.BitcoinNetwork
): Promise<Interfaces.Keys> {
  return Rgb.generateKeys(bitcoinNetwork);
}

/**
 * Restores a wallet from a mnemonic.
 * @param bitcoinNetwork - The Bitcoin network to use (MAINNET, TESTNET, TESTNET4, REGTEST, SIGNET)
 * @param mnemonic - The mnemonic to restore the wallet from
 * @returns Promise resolving to Keys containing mnemonic, xpub, accountXpubVanilla, accountXpubColored, and masterFingerprint
 */
export async function restoreKeys(
  bitcoinNetwork: Interfaces.BitcoinNetwork,
  mnemonic: string
): Promise<Interfaces.Keys> {
  return Rgb.restoreKeys(bitcoinNetwork, mnemonic);
}

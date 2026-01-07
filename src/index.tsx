import Rgb from './NativeRgb';
import * as Interfaces from './Interfaces';
import { Wallet } from './Wallet';

export * from './Interfaces';
export * from './Wallet';

export { Interfaces, Wallet };

export async function generateKeys(
  bitcoinNetwork: Interfaces.BitcoinNetwork,
): Promise<Interfaces.Keys> {
  return Rgb.generateKeys(bitcoinNetwork);
}

export async function restoreKeys(
  bitcoinNetwork: Interfaces.BitcoinNetwork,
  mnemonic: string,
): Promise<Interfaces.Keys> {
  return Rgb.restoreKeys(bitcoinNetwork, mnemonic);
}
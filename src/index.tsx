import Rgb from './NativeRgb';
import * as Interfaces from './Interfaces';

export * from './Interfaces';

export { Interfaces };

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
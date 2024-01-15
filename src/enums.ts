export enum Network {
  Testnet = 'TESTNET',
  MAINNET = 'MAINNET',
}

export interface RGBConfig {
  mnemonic: string;
  xpub: string;
  xpubFingerprint: string;
  bdkDir: string;
  rgbDir: string;
}

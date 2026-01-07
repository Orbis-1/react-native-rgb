export type BitcoinNetwork = 'MAINNET' | 'TESTNET' | 'TESTNET4' | 'REGTEST';

export const BitcoinNetwork = {
  MAINNET: 'MAINNET' as const,
  TESTNET: 'TESTNET' as const,
  TESTNET4: 'TESTNET4' as const,
  REGTEST: 'REGTEST' as const,
} as const;

export type Keys = {
  mnemonic: string;
  xpub: string;
  accountXpubVanilla: string;
  accountXpubColored: string;
  masterFingerprint: string;
};

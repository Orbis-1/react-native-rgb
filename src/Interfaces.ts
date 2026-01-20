export type BitcoinNetwork =
  | 'MAINNET'
  | 'TESTNET'
  | 'TESTNET4'
  | 'REGTEST'
  | 'SIGNET';

export const BitcoinNetwork = {
  MAINNET: 'MAINNET' as const,
  TESTNET: 'TESTNET' as const,
  TESTNET4: 'TESTNET4' as const,
  REGTEST: 'REGTEST' as const,
  SIGNET: 'SIGNET' as const,
} as const;

export type Keys = {
  mnemonic: string;
  xpub: string;
  accountXpubVanilla: string;
  accountXpubColored: string;
  masterFingerprint: string;
};

export type Balance = {
  settled: number;
  future: number;
  spendable: number;
};

export type BtcBalance = {
  vanilla: Balance;
  colored: Balance;
};

export type AssetSchema = 'NIA' | 'UDA' | 'CFA' | 'IFA';

export const AssetSchema = {
  NIA: 'NIA' as const,
  UDA: 'UDA' as const,
  CFA: 'CFA' as const,
  IFA: 'IFA' as const,
} as const;

export type AssignmentType =
  | 'FUNGIBLE'
  | 'NON_FUNGIBLE'
  | 'INFLATION_RIGHT'
  | 'REPLACE_RIGHT'
  | 'ANY';

export type Assignment = {
  type: AssignmentType;
  amount?: number;
};

export type RefreshTransferStatus =
  | 'WAITING_COUNTERPARTY'
  | 'WAITING_CONFIRMATIONS';

export type RefreshFilter = {
  status: RefreshTransferStatus;
  incoming: boolean;
};

export type WitnessData = {
  amountSat: number;
  blinding?: number;
};

export type Recipient = {
  recipientId: string;
  witnessData?: WitnessData;
  assignment: Assignment;
  transportEndpoints: string[];
};

export type Media = {
  filePath: string;
  mime: string;
};

export type AssetCfa = {
  assetId: string;
  name: string;
  details?: string;
  precision: number;
  issuedSupply: number;
  timestamp: number;
  addedAt: number;
  balance: Balance;
  media?: Media;
};

export type AssetIfa = {
  assetId: string;
  ticker: string;
  name: string;
  details?: string;
  precision: number;
  initialSupply: number;
  maxSupply: number;
  knownCirculatingSupply: number;
  timestamp: number;
  addedAt: number;
  balance: Balance;
  media?: Media;
  rejectListUrl?: string;
};

export type AssetNia = {
  assetId: string;
  ticker: string;
  name: string;
  precision: number;
  amounts: number;
  timestamp: number;
  addedAt: number;
  balance: Balance;
};

export type AssetUda = {
  assetId: string;
  ticker: string;
  name: string;
  details?: string;
  precision: number;
  timestamp: number;
  addedAt: number;
  balance: Balance;
  media?: Media;
  attachments: Array<{
    filePath: string;
    mime: string;
  }>;
};

export type Assets = {
  nia: AssetNia[];
  uda: AssetUda[];
  cfa: AssetCfa[];
  ifa: AssetIfa[];
};

export type OperationResult = {
  txid: string;
  batchTransferIdx: number;
};

export type ReceiveData = {
  invoice: string;
  recipientId: string;
  expirationTimestamp: number | null;
  batchTransferIdx: number;
};

export type Transaction = {
  transactionType: 'RGB_SEND' | 'DRAIN' | 'CREATE_UTXOS' | 'USER';
  txid: string;
  received: number;
  sent: number;
  fee: number;
  confirmationTime?: number;
};

export type Transfer = {
  transferIdx: number;
  batchTransferIdx: number;
  createdAt: number;
  updatedAt: number;
  kind: 'ISSUANCE' | 'RECEIVE_BLIND' | 'RECEIVE_WITNESS' | 'SEND' | 'INFLATION';
  status:
    | 'WAITING_COUNTERPARTY'
    | 'WAITING_CONFIRMATIONS'
    | 'SETTLED'
    | 'FAILED';
  txid?: string;
  recipientId?: string;
  receiveUtxo?: number;
  changeUtxo?: number;
  expiration?: number;
  transportEndpoints: string;
  invoiceString?: string;
  consignmentPath?: string;
  assignments: number;
};

export type Unspent = {
  utxo: string;
  vout: number;
  amount: number;
  colorable: string;
  rgbAllocations: number;
};

export type RefreshedTransfer = {
  updatedStatus?:
    | 'WAITING_COUNTERPARTY'
    | 'WAITING_CONFIRMATIONS'
    | 'SETTLED'
    | 'FAILED';
  failure?: string;
};

export type WalletData = {
  dataDir: string;
  bitcoinNetwork: string;
  databaseType: string;
  maxAllocationsPerUtxo: number;
  accountXpubVanilla: string;
  accountXpubColored: string;
  mnemonic?: string;
  masterFingerprint: string;
  vanillaKeychain?: number;
  supportedSchemas: string[];
};

export type AssetMetadata = {
  assetId: string;
  name: string;
  ticker?: string;
  details?: string;
  precision?: number;
  issuedSupply?: number;
  timestamp?: number;
  amounts?: number[];
  assetNia?: AssetNia;
  assetUda?: AssetUda;
  assetCfa?: AssetCfa;
  assetIfa?: AssetIfa;
};

import Rgb from './NativeRgb';
import * as Interfaces from './Interfaces';

export interface WalletOptions {
  network?: Interfaces.BitcoinNetwork;
  supportedSchemas?: Interfaces.AssetSchema[];
  maxAllocationsPerUtxo?: number;
  vanillaKeychain?: number;
}

export class Wallet {
  private walletId: number | null = null;
  private keys: Interfaces.Keys;
  private network: Interfaces.BitcoinNetwork;
  private supportedSchemas: Interfaces.AssetSchema[];
  private maxAllocationsPerUtxo: number;
  private vanillaKeychain: number;
  private initializationPromise: Promise<void> | null = null;

  constructor(keys: Interfaces.Keys, options?: WalletOptions) {
    this.keys = keys;
    this.network = options?.network || 'TESTNET';
    this.supportedSchemas = options?.supportedSchemas || [
      Interfaces.AssetSchema.CFA,
      Interfaces.AssetSchema.NIA,
      Interfaces.AssetSchema.UDA,
    ];
    this.maxAllocationsPerUtxo = options?.maxAllocationsPerUtxo ?? 1;
    this.vanillaKeychain = options?.vanillaKeychain ?? 0;
  }

  /**
   * Ensure the wallet is initialized. Called automatically by other methods.
   */
  private async ensureInitialized(): Promise<void> {
    if (this.walletId !== null) {
      return; // Already initialized
    }

    // If initialization is in progress, wait for it
    if (this.initializationPromise !== null) {
      return this.initializationPromise;
    }

    // Start initialization
    this.initializationPromise = (async () => {
      this.walletId = await Rgb.initializeWallet(
        this.network,
        this.keys.accountXpubVanilla,
        this.keys.accountXpubColored,
        this.keys.mnemonic,
        this.keys.masterFingerprint,
        this.supportedSchemas,
        this.maxAllocationsPerUtxo,
        this.vanillaKeychain
      );
    })();

    await this.initializationPromise;
  }

  /**
   * Go online with the wallet
   * @param indexerUrl - The indexer URL to connect to
   * @param skipConsistencyCheck - Whether to skip consistency check (default: false)
   */
  async goOnline(
    indexerUrl: string,
    skipConsistencyCheck: boolean = false
  ): Promise<void> {
    await this.ensureInitialized();

    if (this.walletId === null) {
      throw new Error('Failed to initialize wallet');
    }

    await Rgb.goOnline(this.walletId, skipConsistencyCheck, indexerUrl);
  }

  /**
   * Get the BTC balance
   * @param skipSync - Whether to skip sync (default: false)
   */
  async getBtcBalance(
    skipSync: boolean = false
  ): Promise<Interfaces.BtcBalance> {
    await this.ensureInitialized();

    if (this.walletId === null) {
      throw new Error('Failed to initialize wallet');
    }

    return await Rgb.getBtcBalance(this.walletId, skipSync);
  }

  /**
   * Close the wallet and free resources
   */
  async close(): Promise<void> {
    if (this.walletId === null) {
      return; // Already closed or never initialized
    }

    await Rgb.walletClose(this.walletId);
    this.walletId = null;
    this.initializationPromise = null;
  }

  /**
   * Check if the wallet is initialized
   */
  isInitialized(): boolean {
    return this.walletId !== null;
  }

  /**
   * Get the wallet ID (for internal use)
   */
  private getWalletId(): number {
    if (this.walletId === null) {
      throw new Error('Wallet is not initialized');
    }
    return this.walletId;
  }

  // Backup methods
  async backup(backupPath: string, password: string): Promise<void> {
    await this.ensureInitialized();
    await Rgb.backup(this.getWalletId(), backupPath, password);
  }

  async backupInfo(): Promise<boolean> {
    await this.ensureInitialized();
    return await Rgb.backupInfo(this.getWalletId());
  }

  // Receive methods
  async blindReceive(
    assetId: string | null,
    assignment: Interfaces.Assignment,
    durationSeconds: number | null,
    transportEndpoints: string[],
    minConfirmations: number
  ): Promise<Interfaces.ReceiveData> {
    await this.ensureInitialized();
    return await Rgb.blindReceive(
      this.getWalletId(),
      assetId,
      assignment,
      durationSeconds,
      transportEndpoints,
      minConfirmations
    );
  }

  async witnessReceive(
    assetId: string | null,
    assignment: Interfaces.Assignment,
    durationSeconds: number | null,
    transportEndpoints: string[],
    minConfirmations: number
  ): Promise<Interfaces.ReceiveData> {
    await this.ensureInitialized();
    return await Rgb.witnessReceive(
      this.getWalletId(),
      assetId,
      assignment,
      durationSeconds,
      transportEndpoints,
      minConfirmations
    );
  }

  // UTXO methods
  async createUtxos(
    upTo: boolean,
    num: number | null,
    size: number | null,
    feeRate: number,
    skipSync: boolean = false
  ): Promise<number> {
    await this.ensureInitialized();
    return await Rgb.createUtxos(
      this.getWalletId(),
      upTo,
      num,
      size,
      feeRate,
      skipSync
    );
  }

  async createUtxosBegin(
    upTo: boolean,
    num: number | null,
    size: number | null,
    feeRate: number,
    skipSync: boolean = false
  ): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.createUtxosBegin(
      this.getWalletId(),
      upTo,
      num,
      size,
      feeRate,
      skipSync
    );
  }

  async createUtxosEnd(
    signedPsbt: string,
    skipSync: boolean = false
  ): Promise<number> {
    await this.ensureInitialized();
    return await Rgb.createUtxosEnd(this.getWalletId(), signedPsbt, skipSync);
  }

  // Transfer methods
  async deleteTransfers(
    batchTransferIdx: number | null,
    noAssetOnly: boolean
  ): Promise<boolean> {
    await this.ensureInitialized();
    return await Rgb.deleteTransfers(
      this.getWalletId(),
      batchTransferIdx,
      noAssetOnly
    );
  }

  async failTransfers(
    batchTransferIdx: number | null,
    noAssetOnly: boolean,
    skipSync: boolean = false
  ): Promise<boolean> {
    await this.ensureInitialized();
    return await Rgb.failTransfers(
      this.getWalletId(),
      batchTransferIdx,
      noAssetOnly,
      skipSync
    );
  }

  // Drain methods
  async drainTo(
    address: string,
    destroyAssets: boolean,
    feeRate: number
  ): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.drainTo(
      this.getWalletId(),
      address,
      destroyAssets,
      feeRate
    );
  }

  async drainToBegin(
    address: string,
    destroyAssets: boolean,
    feeRate: number
  ): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.drainToBegin(
      this.getWalletId(),
      address,
      destroyAssets,
      feeRate
    );
  }

  async drainToEnd(signedPsbt: string): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.drainToEnd(this.getWalletId(), signedPsbt);
  }

  // PSBT methods
  async finalizePsbt(signedPsbt: string): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.finalizePsbt(this.getWalletId(), signedPsbt);
  }

  async signPsbt(unsignedPsbt: string): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.signPsbt(this.getWalletId(), unsignedPsbt);
  }

  // Getter methods
  async getAddress(): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.getAddress(this.getWalletId());
  }

  async getAssetBalance(assetId: string): Promise<Interfaces.Balance> {
    await this.ensureInitialized();
    return await Rgb.getAssetBalance(this.getWalletId(), assetId);
  }

  async getAssetMetadata(assetId: string): Promise<Interfaces.AssetMetadata> {
    await this.ensureInitialized();
    return await Rgb.getAssetMetadata(this.getWalletId(), assetId);
  }

  async getFeeEstimation(blocks: number): Promise<number> {
    await this.ensureInitialized();
    return await Rgb.getFeeEstimation(this.getWalletId(), blocks);
  }

  async getMediaDir(): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.getMediaDir(this.getWalletId());
  }

  async getWalletData(): Promise<Interfaces.WalletData> {
    await this.ensureInitialized();
    return await Rgb.getWalletData(this.getWalletId());
  }

  async getWalletDir(): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.getWalletDir(this.getWalletId());
  }

  // Inflation methods
  async inflate(
    assetId: string,
    inflationAmounts: number[],
    feeRate: number,
    minConfirmations: number
  ): Promise<Interfaces.OperationResult> {
    await this.ensureInitialized();
    return await Rgb.inflate(
      this.getWalletId(),
      assetId,
      inflationAmounts,
      feeRate,
      minConfirmations
    );
  }

  async inflateBegin(
    assetId: string,
    inflationAmounts: number[],
    feeRate: number,
    minConfirmations: number
  ): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.inflateBegin(
      this.getWalletId(),
      assetId,
      inflationAmounts,
      feeRate,
      minConfirmations
    );
  }

  async inflateEnd(signedPsbt: string): Promise<Interfaces.OperationResult> {
    await this.ensureInitialized();
    return await Rgb.inflateEnd(this.getWalletId(), signedPsbt);
  }

  // Asset issuance methods
  async issueAssetCfa(
    name: string,
    details: string | null,
    precision: number,
    amounts: number[],
    filePath: string | null
  ): Promise<Interfaces.AssetCfa> {
    await this.ensureInitialized();
    return await Rgb.issueAssetCfa(
      this.getWalletId(),
      name,
      details,
      precision,
      amounts,
      filePath
    );
  }

  async issueAssetIfa(
    ticker: string,
    name: string,
    precision: number,
    amounts: number[],
    inflationAmounts: number[],
    replaceRightsNum: number,
    rejectListUrl: string | null
  ): Promise<Interfaces.AssetIfa> {
    await this.ensureInitialized();
    return await Rgb.issueAssetIfa(
      this.getWalletId(),
      ticker,
      name,
      precision,
      amounts,
      inflationAmounts,
      replaceRightsNum,
      rejectListUrl
    );
  }

  async issueAssetNia(
    ticker: string,
    name: string,
    precision: number,
    amounts: number[]
  ): Promise<Interfaces.AssetNia> {
    await this.ensureInitialized();
    return await Rgb.issueAssetNia(
      this.getWalletId(),
      ticker,
      name,
      precision,
      amounts
    );
  }

  async issueAssetUda(
    ticker: string,
    name: string,
    details: string | null,
    precision: number,
    mediaFilePath: string | null,
    attachmentsFilePaths: string[]
  ): Promise<Interfaces.AssetUda> {
    await this.ensureInitialized();
    return await Rgb.issueAssetUda(
      this.getWalletId(),
      ticker,
      name,
      details,
      precision,
      mediaFilePath,
      attachmentsFilePaths
    );
  }

  // List methods
  async listAssets(
    filterAssetSchemas: Interfaces.AssetSchema[]
  ): Promise<Interfaces.Assets> {
    await this.ensureInitialized();
    return await Rgb.listAssets(this.getWalletId(), filterAssetSchemas);
  }

  async listTransactions(
    skipSync: boolean = false
  ): Promise<Interfaces.Transaction[]> {
    await this.ensureInitialized();
    return await Rgb.listTransactions(this.getWalletId(), skipSync);
  }

  async listTransfers(assetId: string | null): Promise<Interfaces.Transfer[]> {
    await this.ensureInitialized();
    return await Rgb.listTransfers(this.getWalletId(), assetId);
  }

  async listUnspents(
    settledOnly: boolean,
    skipSync: boolean = false
  ): Promise<Interfaces.Unspent[]> {
    await this.ensureInitialized();
    return await Rgb.listUnspents(this.getWalletId(), settledOnly, skipSync);
  }

  // Refresh method
  async refresh(
    assetId: string | null,
    filter: Interfaces.RefreshFilter[],
    skipSync: boolean = false
  ): Promise<Record<string, Interfaces.RefreshedTransfer>> {
    await this.ensureInitialized();
    return await Rgb.refresh(this.getWalletId(), assetId, filter, skipSync);
  }

  // Send methods
  async send(
    recipientMap: Record<string, Interfaces.Recipient[]>,
    donation: boolean,
    feeRate: number,
    minConfirmations: number,
    skipSync: boolean = false
  ): Promise<Interfaces.OperationResult> {
    await this.ensureInitialized();
    return await Rgb.send(
      this.getWalletId(),
      recipientMap,
      donation,
      feeRate,
      minConfirmations,
      skipSync
    );
  }

  async sendBegin(
    recipientMap: Record<string, Interfaces.Recipient[]>,
    donation: boolean,
    feeRate: number,
    minConfirmations: number
  ): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.sendBegin(
      this.getWalletId(),
      recipientMap,
      donation,
      feeRate,
      minConfirmations
    );
  }

  async sendEnd(
    signedPsbt: string,
    skipSync: boolean = false
  ): Promise<Interfaces.OperationResult> {
    await this.ensureInitialized();
    return await Rgb.sendEnd(this.getWalletId(), signedPsbt, skipSync);
  }

  // BTC send methods
  async sendBtc(
    address: string,
    amount: number,
    feeRate: number,
    skipSync: boolean = false
  ): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.sendBtc(
      this.getWalletId(),
      address,
      amount,
      feeRate,
      skipSync
    );
  }

  async sendBtcBegin(
    address: string,
    amount: number,
    feeRate: number,
    skipSync: boolean = false
  ): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.sendBtcBegin(
      this.getWalletId(),
      address,
      amount,
      feeRate,
      skipSync
    );
  }

  async sendBtcEnd(
    signedPsbt: string,
    skipSync: boolean = false
  ): Promise<string> {
    await this.ensureInitialized();
    return await Rgb.sendBtcEnd(this.getWalletId(), signedPsbt, skipSync);
  }

  // Sync method
  async sync(): Promise<void> {
    await this.ensureInitialized();
    await Rgb.sync(this.getWalletId());
  }
}

export interface LockState {
  recordId: string;
  recordType: string;
  lockHolder: string;
  lockHolderSessionId: string;
  lockTimestamp: number;
  lockStatus: LockStatus;
  version: number;
  lastModified: number;
  conflictResolution?: ConflictResolution;
}

export enum LockStatus {
  AVAILABLE = 'AVAILABLE',
  LOCKED = 'LOCKED',
  PENDING = 'PENDING',
  CONFLICT = 'CONFLICT',
  EXPIRED = 'EXPIRED'
}

export interface LockRequest {
  recordId: string;
  recordType: string;
  userId: string;
  sessionId: string;
  timestamp: number;
  requestType: LockRequestType;
}

export enum LockRequestType {
  ACQUIRE = 'ACQUIRE',
  RELEASE = 'RELEASE',
  EXTEND = 'EXTEND',
  FORCE_RELEASE = 'FORCE_RELEASE'
}

export interface LockResponse {
  success: boolean;
  lockState: LockState;
  message?: string;
  conflictData?: ConflictData;
}

export interface ConflictData {
  currentLockHolder: string;
  conflictingChanges: any[];
  serverVersion: number;
  clientVersion: number;
}

export interface ConflictResolution {
  strategy: ConflictStrategy;
  resolvedData: any;
  resolvedBy: string;
  resolvedAt: number;
}

export enum ConflictStrategy {
  MERGE = 'MERGE',
  OVERWRITE = 'OVERWRITE',
  DISCARD = 'DISCARD',
  MANUAL = 'MANUAL'
}

export interface RecordLockState {
  [recordKey: string]: LockState;
}

export interface GlobalLockState {
  locks: RecordLockState;
  connectionStatus: ConnectionStatus;
  syncStatus: SyncStatus;
  lastSyncTimestamp: number;
  pendingOperations: LockOperation[];
  debugMode: boolean;
}

export enum ConnectionStatus {
  CONNECTED = 'CONNECTED',
  DISCONNECTED = 'DISCONNECTED',
  RECONNECTING = 'RECONNECTING',
  ERROR = 'ERROR'
}

export enum SyncStatus {
  SYNCED = 'SYNCED',
  SYNCING = 'SYNCING',
  OUT_OF_SYNC = 'OUT_OF_SYNC',
  SYNC_ERROR = 'SYNC_ERROR'
}

export interface LockOperation {
  id: string;
  type: LockRequestType;
  recordId: string;
  recordType: string;
  timestamp: number;
  retryCount: number;
  maxRetries: number;
  status: OperationStatus;
}

export enum OperationStatus {
  PENDING = 'PENDING',
  EXECUTING = 'EXECUTING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED'
}

export interface LockEvent {
  type: LockEventType;
  recordId: string;
  recordType: string;
  lockState?: LockState;
  timestamp: number;
  userId: string;
  sessionId: string;
}

export enum LockEventType {
  LOCK_ACQUIRED = 'LOCK_ACQUIRED',
  LOCK_RELEASED = 'LOCK_RELEASED',
  LOCK_EXTENDED = 'LOCK_EXTENDED',
  LOCK_EXPIRED = 'LOCK_EXPIRED',
  LOCK_CONFLICT = 'LOCK_CONFLICT',
  SYNC_REQUIRED = 'SYNC_REQUIRED',
  CONNECTION_LOST = 'CONNECTION_LOST',
  CONNECTION_RESTORED = 'CONNECTION_RESTORED'
}
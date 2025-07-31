import { Injectable } from '@angular/core';
import { GlobalLockState, LockState, LockOperation } from '../models/lock-state.model';

@Injectable({
  providedIn: 'root'
})
export class LockPersistenceService {
  private readonly STORAGE_KEY_PREFIX = 'tip-lock-state';
  private readonly STATE_KEY = `${this.STORAGE_KEY_PREFIX}-global`;
  private readonly MIGRATION_KEY = `${this.STORAGE_KEY_PREFIX}-migration`;
  private readonly VERSION_KEY = `${this.STORAGE_KEY_PREFIX}-version`;
  
  private readonly CURRENT_VERSION = '1.0.0';
  private readonly MAX_STORAGE_SIZE = 5 * 1024 * 1024; // 5MB limit
  private readonly CLEANUP_THRESHOLD = 0.8; // Cleanup when 80% full

  constructor() {
    this.initializeStorage();
  }

  private initializeStorage(): void {
    this.checkAndMigrateData();
    this.cleanupOldData();
  }

  public async saveState(state: GlobalLockState): Promise<void> {
    try {
      // Check storage size before saving
      if (this.getStorageSize() > this.MAX_STORAGE_SIZE * this.CLEANUP_THRESHOLD) {
        await this.performStorageCleanup();
      }

      const stateToSave = this.prepareStateForStorage(state);
      const serialized = JSON.stringify(stateToSave);
      
      // Use IndexedDB for large data, localStorage for small data
      if (serialized.length > 1024 * 100) { // 100KB threshold
        await this.saveToIndexedDB(stateToSave);
      } else {
        localStorage.setItem(this.STATE_KEY, serialized);
      }

      // Save timestamp for cleanup purposes
      localStorage.setItem(`${this.STATE_KEY}-timestamp`, Date.now().toString());
      
    } catch (error) {
      console.error('Error saving lock state:', error);
      // Fallback to memory-only operation
      this.handleStorageError(error);
    }
  }

  public async loadState(): Promise<Partial<GlobalLockState> | null> {
    try {
      // Try IndexedDB first, then localStorage
      let state = await this.loadFromIndexedDB();
      
      if (!state) {
        const serialized = localStorage.getItem(this.STATE_KEY);
        if (serialized) {
          state = JSON.parse(serialized);
        }
      }

      if (state) {
        return this.validateAndCleanState(state);
      }

      return null;
    } catch (error) {
      console.error('Error loading lock state:', error);
      return null;
    }
  }

  private prepareStateForStorage(state: GlobalLockState): any {
    // Only persist essential data, exclude transient state
    return {
      locks: this.filterActiveLocks(state.locks),
      pendingOperations: state.pendingOperations.filter(op => 
        op.status === 'PENDING' && op.retryCount < op.maxRetries
      ),
      lastSyncTimestamp: state.lastSyncTimestamp,
      version: this.CURRENT_VERSION,
      timestamp: Date.now()
    };
  }

  private filterActiveLocks(locks: { [key: string]: LockState }): { [key: string]: LockState } {
    const now = Date.now();
    const activeTimeout = 24 * 60 * 60 * 1000; // 24 hours
    const filtered: { [key: string]: LockState } = {};

    Object.entries(locks).forEach(([key, lock]) => {
      // Only keep locks that are recent and not expired
      if (now - lock.lastModified < activeTimeout && lock.lockStatus !== 'EXPIRED') {
        filtered[key] = lock;
      }
    });

    return filtered;
  }

  private validateAndCleanState(state: any): Partial<GlobalLockState> {
    // Validate state structure and clean up invalid data
    const validatedState: Partial<GlobalLockState> = {};

    if (state.locks && typeof state.locks === 'object') {
      validatedState.locks = this.validateLocks(state.locks);
    }

    if (Array.isArray(state.pendingOperations)) {
      validatedState.pendingOperations = this.validatePendingOperations(state.pendingOperations);
    }

    if (typeof state.lastSyncTimestamp === 'number') {
      validatedState.lastSyncTimestamp = state.lastSyncTimestamp;
    }

    return validatedState;
  }

  private validateLocks(locks: any): { [key: string]: LockState } {
    const validated: { [key: string]: LockState } = {};
    
    Object.entries(locks).forEach(([key, lock]: [string, any]) => {
      if (this.isValidLockState(lock)) {
        validated[key] = lock as LockState;
      }
    });

    return validated;
  }

  private validatePendingOperations(operations: any[]): LockOperation[] {
    return operations.filter(op => this.isValidLockOperation(op)) as LockOperation[];
  }

  private isValidLockState(lock: any): boolean {
    return lock &&
           typeof lock.recordId === 'string' &&
           typeof lock.recordType === 'string' &&
           typeof lock.lockHolder === 'string' &&
           typeof lock.lockTimestamp === 'number' &&
           typeof lock.lastModified === 'number' &&
           ['AVAILABLE', 'LOCKED', 'PENDING', 'CONFLICT', 'EXPIRED'].includes(lock.lockStatus);
  }

  private isValidLockOperation(operation: any): boolean {
    return operation &&
           typeof operation.id === 'string' &&
           typeof operation.recordId === 'string' &&
           typeof operation.recordType === 'string' &&
           typeof operation.timestamp === 'number' &&
           ['ACQUIRE', 'RELEASE', 'EXTEND', 'FORCE_RELEASE'].includes(operation.type);
  }

  private async saveToIndexedDB(state: any): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('TipLockState', 1);
      
      request.onerror = () => reject(request.error);
      
      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains('lockState')) {
          db.createObjectStore('lockState', { keyPath: 'id' });
        }
      };
      
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction(['lockState'], 'readwrite');
        const store = transaction.objectStore('lockState');
        
        const stateRecord = {
          id: 'global',
          ...state
        };
        
        const putRequest = store.put(stateRecord);
        putRequest.onsuccess = () => resolve();
        putRequest.onerror = () => reject(putRequest.error);
      };
    });
  }

  private async loadFromIndexedDB(): Promise<any | null> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('TipLockState', 1);
      
      request.onerror = () => {
        console.warn('IndexedDB not available, falling back to localStorage');
        resolve(null);
      };
      
      request.onsuccess = () => {
        const db = request.result;
        
        if (!db.objectStoreNames.contains('lockState')) {
          resolve(null);
          return;
        }
        
        const transaction = db.transaction(['lockState'], 'readonly');
        const store = transaction.objectStore('lockState');
        const getRequest = store.get('global');
        
        getRequest.onsuccess = () => {
          const result = getRequest.result;
          resolve(result ? { ...result, id: undefined } : null);
        };
        
        getRequest.onerror = () => resolve(null);
      };
    });
  }

  private checkAndMigrateData(): void {
    const currentVersion = localStorage.getItem(this.VERSION_KEY);
    
    if (!currentVersion || currentVersion !== this.CURRENT_VERSION) {
      this.performDataMigration(currentVersion);
      localStorage.setItem(this.VERSION_KEY, this.CURRENT_VERSION);
    }
  }

  private performDataMigration(fromVersion: string | null): void {
    console.log(`Migrating lock state data from version ${fromVersion} to ${this.CURRENT_VERSION}`);
    
    try {
      if (!fromVersion) {
        // First time initialization
        this.initializeFirstTimeStorage();
      } else {
        // Version-specific migrations
        this.performVersionMigration(fromVersion);
      }
      
      localStorage.setItem(this.MIGRATION_KEY, Date.now().toString());
    } catch (error) {
      console.error('Data migration failed:', error);
      this.clearAllStoredData();
    }
  }

  private initializeFirstTimeStorage(): void {
    // Clear any existing data to start fresh
    this.clearAllStoredData();
  }

  private performVersionMigration(fromVersion: string): void {
    // Future version migrations will be implemented here
    switch (fromVersion) {
      default:
        console.log('No specific migration needed');
        break;
    }
  }

  private async performStorageCleanup(): Promise<void> {
    console.log('Performing storage cleanup...');
    
    try {
      // Clean up expired locks from localStorage
      this.cleanupLocalStorage();
      
      // Clean up IndexedDB
      await this.cleanupIndexedDB();
      
      console.log('Storage cleanup completed');
    } catch (error) {
      console.error('Storage cleanup failed:', error);
    }
  }

  private cleanupLocalStorage(): void {
    const keys = Object.keys(localStorage);
    const lockKeys = keys.filter(key => key.startsWith(this.STORAGE_KEY_PREFIX));
    
    lockKeys.forEach(key => {
      if (key.includes('-timestamp')) {
        const timestampStr = localStorage.getItem(key);
        if (timestampStr) {
          const timestamp = parseInt(timestampStr);
          const age = Date.now() - timestamp;
          
          // Remove data older than 7 days
          if (age > 7 * 24 * 60 * 60 * 1000) {
            const dataKey = key.replace('-timestamp', '');
            localStorage.removeItem(dataKey);
            localStorage.removeItem(key);
          }
        }
      }
    });
  }

  private async cleanupIndexedDB(): Promise<void> {
    return new Promise((resolve) => {
      const request = indexedDB.open('TipLockState', 1);
      
      request.onsuccess = () => {
        const db = request.result;
        
        if (db.objectStoreNames.contains('lockState')) {
          const transaction = db.transaction(['lockState'], 'readwrite');
          const store = transaction.objectStore('lockState');
          
          // For now, just ensure we don't have too many records
          // In the future, implement more sophisticated cleanup
          const countRequest = store.count();
          countRequest.onsuccess = () => {
            if (countRequest.result > 100) {
              // Clean up old records if we have too many
              console.log('IndexedDB cleanup - record count:', countRequest.result);
            }
            resolve();
          };
        } else {
          resolve();
        }
      };
      
      request.onerror = () => resolve();
    });
  }

  private cleanupOldData(): void {
    // Remove any legacy storage keys that might exist
    const legacyKeys = [
      'tip-locks',
      'tip-lock-coordination',
      'lock-state'
    ];
    
    legacyKeys.forEach(key => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    });
  }

  private getStorageSize(): number {
    let totalSize = 0;
    
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key) && key.startsWith(this.STORAGE_KEY_PREFIX)) {
        totalSize += localStorage[key].length;
      }
    }
    
    return totalSize;
  }

  private handleStorageError(error: any): void {
    console.warn('Storage operation failed, switching to memory-only mode:', error);
    
    // Could implement fallback strategies here:
    // 1. Switch to sessionStorage
    // 2. Use in-memory storage only
    // 3. Reduce data being stored
  }

  public clearAllStoredData(): void {
    // Clear localStorage
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(this.STORAGE_KEY_PREFIX)) {
        localStorage.removeItem(key);
      }
    });

    // Clear IndexedDB
    indexedDB.deleteDatabase('TipLockState');
  }

  public async exportState(): Promise<string> {
    const state = await this.loadState();
    return JSON.stringify(state, null, 2);
  }

  public async importState(stateJson: string): Promise<void> {
    try {
      const state = JSON.parse(stateJson);
      const validatedState = this.validateAndCleanState(state);
      
      // Save as a full state object
      const fullState: GlobalLockState = {
        locks: validatedState.locks || {},
        connectionStatus: 'DISCONNECTED' as any,
        syncStatus: 'OUT_OF_SYNC' as any,
        lastSyncTimestamp: validatedState.lastSyncTimestamp || 0,
        pendingOperations: validatedState.pendingOperations || [],
        debugMode: false
      };
      
      await this.saveState(fullState);
    } catch (error) {
      throw new Error(`Failed to import state: ${error.message}`);
    }
  }
}
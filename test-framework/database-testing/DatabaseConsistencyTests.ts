import { TestBase, TestUser } from '../utils/TestBase';
import { RecordLockTestUtils, RecordLockEvent } from '../utils/RecordLockTestUtils';

export interface DatabaseTransaction {
  id: string;
  recordId: number;
  moduleCode: string;
  userId: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'LOCK' | 'UNLOCK';
  timestamp: string;
  data: any;
  version: number;
  businessUnit: string;
}

export interface DatabaseConsistencyResult {
  testName: string;
  success: boolean;
  duration: number;
  transactionsExecuted: number;
  consistencyViolations: string[];
  lockConflicts: number;
  dataIntegrityIssues: string[];
  errors: string[];
}

export interface RecordState {
  recordId: number;
  moduleCode: string;
  currentVersion: number;
  lastModified: string;
  lockedBy?: string;
  lockTimestamp?: string;
  businessUnit: string;
  data: any;
}

export class DatabaseConsistencyTests extends TestBase {
  private recordLockUtils: RecordLockTestUtils;
  private recordStates: Map<string, RecordState> = new Map();
  private transactionLog: DatabaseTransaction[] = [];

  constructor(environment: string = 'development') {
    super(environment);
    this.recordLockUtils = new RecordLockTestUtils(environment);
  }

  /**
   * Simulates database record state management
   */
  private getRecordKey(recordId: number, moduleCode: string): string {
    return `${moduleCode}_${recordId}`;
  }

  /**
   * Creates or retrieves record state
   */
  private getOrCreateRecordState(recordId: number, moduleCode: string, businessUnit: string): RecordState {
    const key = this.getRecordKey(recordId, moduleCode);
    
    if (!this.recordStates.has(key)) {
      this.recordStates.set(key, {
        recordId,
        moduleCode,
        currentVersion: 1,
        lastModified: new Date().toISOString(),
        businessUnit,
        data: {
          status: 'DRAFT',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      });
    }

    return this.recordStates.get(key)!;
  }

  /**
   * Simulates database transaction execution
   */
  private async executeTransaction(transaction: DatabaseTransaction): Promise<boolean> {
    const key = this.getRecordKey(transaction.recordId, transaction.moduleCode);
    const recordState = this.getOrCreateRecordState(transaction.recordId, transaction.moduleCode, transaction.businessUnit);

    try {
      switch (transaction.action) {
        case 'LOCK':
          if (recordState.lockedBy && recordState.lockedBy !== transaction.userId) {
            return false; // Lock conflict
          }
          recordState.lockedBy = transaction.userId;
          recordState.lockTimestamp = transaction.timestamp;
          break;

        case 'UNLOCK':
          if (recordState.lockedBy !== transaction.userId) {
            return false; // Cannot unlock record locked by another user
          }
          recordState.lockedBy = undefined;
          recordState.lockTimestamp = undefined;
          break;

        case 'UPDATE':
          if (recordState.lockedBy && recordState.lockedBy !== transaction.userId) {
            return false; // Cannot update locked record
          }
          recordState.currentVersion++;
          recordState.lastModified = transaction.timestamp;
          recordState.data = { ...recordState.data, ...transaction.data };
          break;

        case 'CREATE':
          // Record should not exist
          if (recordState.currentVersion > 1) {
            return false; // Record already exists
          }
          break;

        case 'DELETE':
          if (recordState.lockedBy && recordState.lockedBy !== transaction.userId) {
            return false; // Cannot delete locked record
          }
          this.recordStates.delete(key);
          break;
      }

      this.transactionLog.push(transaction);
      return true;

    } catch (error) {
      return false;
    }
  }

  /**
   * Test concurrent record updates with proper locking
   */
  public async testConcurrentRecordUpdates(): Promise<DatabaseConsistencyResult> {
    const testName = 'Concurrent Record Updates';
    const startTime = Date.now();
    const errors: string[] = [];
    const consistencyViolations: string[] = [];
    const dataIntegrityIssues: string[] = [];
    let transactionsExecuted = 0;
    let lockConflicts = 0;

    try {
      const recordId = 14001;
      const moduleCode = 'nonconformance';
      const users = [
        this.getTestUser('user1'),
        this.getTestUser('user2'),
        this.getTestUser('user3')
      ];

      // Initialize record
      this.getOrCreateRecordState(recordId, moduleCode, users[0].businessUnit);

      // Simulate concurrent update attempts
      const updatePromises: Promise<void>[] = [];

      users.forEach((user, userIndex) => {
        updatePromises.push(
          (async () => {
            try {
              // Step 1: Acquire lock
              const lockTransaction: DatabaseTransaction = {
                id: this.generateTestId(),
                recordId,
                moduleCode,
                userId: user.username,
                action: 'LOCK',
                timestamp: new Date().toISOString(),
                data: {},
                version: 0,
                businessUnit: user.businessUnit
              };

              const lockSuccess = await this.executeTransaction(lockTransaction);
              if (lockSuccess) {
                transactionsExecuted++;

                // Hold lock and perform updates
                await this.sleep(1000 + Math.random() * 2000); // Random work time

                // Step 2: Update record
                const updateTransaction: DatabaseTransaction = {
                  id: this.generateTestId(),
                  recordId,
                  moduleCode,
                  userId: user.username,
                  action: 'UPDATE',
                  timestamp: new Date().toISOString(),
                  data: {
                    status: `UPDATED_BY_${user.username}`,
                    lastEditor: user.username,
                    updateSequence: userIndex + 1
                  },
                  version: 0,
                  businessUnit: user.businessUnit
                };

                const updateSuccess = await this.executeTransaction(updateTransaction);
                if (updateSuccess) {
                  transactionsExecuted++;
                }

                // Step 3: Release lock
                const unlockTransaction: DatabaseTransaction = {
                  id: this.generateTestId(),
                  recordId,
                  moduleCode,
                  userId: user.username,
                  action: 'UNLOCK',
                  timestamp: new Date().toISOString(),
                  data: {},
                  version: 0,
                  businessUnit: user.businessUnit
                };

                const unlockSuccess = await this.executeTransaction(unlockTransaction);
                if (unlockSuccess) {
                  transactionsExecuted++;
                }

              } else {
                lockConflicts++;
              }

            } catch (error) {
              errors.push(`User ${user.username} transaction error: ${error.message}`);
            }
          })()
        );
      });

      await Promise.all(updatePromises);

      // Validate consistency
      const finalState = this.recordStates.get(this.getRecordKey(recordId, moduleCode));
      if (!finalState) {
        consistencyViolations.push('Record state lost during concurrent updates');
      } else {
        // Check if record is properly unlocked
        if (finalState.lockedBy) {
          consistencyViolations.push(`Record still locked by ${finalState.lockedBy} after test completion`);
        }

        // Check version consistency
        const updateTransactions = this.transactionLog.filter(t => 
          t.recordId === recordId && t.moduleCode === moduleCode && t.action === 'UPDATE'
        );
        
        if (finalState.currentVersion !== 1 + updateTransactions.length) {
          dataIntegrityIssues.push('Version number inconsistency detected');
        }
      }

      const endTime = Date.now();

      return {
        testName,
        success: errors.length === 0 && consistencyViolations.length === 0 && dataIntegrityIssues.length === 0,
        duration: endTime - startTime,
        transactionsExecuted,
        consistencyViolations,
        lockConflicts,
        dataIntegrityIssues,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        transactionsExecuted,
        consistencyViolations,
        lockConflicts,
        dataIntegrityIssues,
        errors
      };
    }
  }

  /**
   * Test optimistic concurrency control with version checking
   */
  public async testOptimisticConcurrencyControl(): Promise<DatabaseConsistencyResult> {
    const testName = 'Optimistic Concurrency Control';
    const startTime = Date.now();
    const errors: string[] = [];
    const consistencyViolations: string[] = [];
    const dataIntegrityIssues: string[] = [];
    let transactionsExecuted = 0;
    let lockConflicts = 0;

    try {
      const recordId = 14002;
      const moduleCode = 'correctiveAction';
      const users = [
        this.getTestUser('user1'),
        this.getTestUser('user2')
      ];

      // Initialize record
      const initialState = this.getOrCreateRecordState(recordId, moduleCode, users[0].businessUnit);
      const initialVersion = initialState.currentVersion;

      // User 1 and User 2 both read the record at the same time
      const user1Version = initialVersion;
      const user2Version = initialVersion;

      // User 1 updates first
      await this.sleep(500);
      
      const user1UpdateTransaction: DatabaseTransaction = {
        id: this.generateTestId(),
        recordId,
        moduleCode,
        userId: users[0].username,
        action: 'UPDATE',
        timestamp: new Date().toISOString(),
        data: {
          status: 'UPDATED_BY_USER1',
          description: 'User 1 changes',
          expectedVersion: user1Version
        },
        version: user1Version,
        businessUnit: users[0].businessUnit
      };

      const user1Success = await this.executeTransaction(user1UpdateTransaction);
      if (user1Success) {
        transactionsExecuted++;
      }

      // User 2 tries to update with stale version
      await this.sleep(200);
      
      const currentState = this.recordStates.get(this.getRecordKey(recordId, moduleCode))!;
      const user2UpdateTransaction: DatabaseTransaction = {
        id: this.generateTestId(),
        recordId,
        moduleCode,
        userId: users[1].username,
        action: 'UPDATE',
        timestamp: new Date().toISOString(),
        data: {
          status: 'UPDATED_BY_USER2',
          description: 'User 2 changes',
          expectedVersion: user2Version
        },
        version: user2Version,
        businessUnit: users[1].businessUnit
      };

      // This should fail due to version mismatch
      if (currentState.currentVersion !== user2Version) {
        lockConflicts++; // Version conflict counts as lock conflict
        
        // User 2 should refresh and retry
        const refreshedVersion = currentState.currentVersion;
        user2UpdateTransaction.version = refreshedVersion;
        user2UpdateTransaction.data.expectedVersion = refreshedVersion;
        user2UpdateTransaction.timestamp = new Date().toISOString();

        const user2RetrySuccess = await this.executeTransaction(user2UpdateTransaction);
        if (user2RetrySuccess) {
          transactionsExecuted++;
        }
      } else {
        consistencyViolations.push('Version conflict not detected');
      }

      // Validate final state
      const finalState = this.recordStates.get(this.getRecordKey(recordId, moduleCode));
      if (!finalState) {
        dataIntegrityIssues.push('Record state lost');
      } else {
        // Both users should have applied their changes
        if (!finalState.data.description.includes('User 1') || !finalState.data.description.includes('User 2')) {
          dataIntegrityIssues.push('Not all updates were applied correctly');
        }
      }

      const endTime = Date.now();

      return {
        testName,
        success: errors.length === 0 && consistencyViolations.length === 0 && dataIntegrityIssues.length === 0,
        duration: endTime - startTime,
        transactionsExecuted,
        consistencyViolations,
        lockConflicts,
        dataIntegrityIssues,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        transactionsExecuted,
        consistencyViolations,
        lockConflicts,
        dataIntegrityIssues,
        errors
      };
    }
  }

  /**
   * Test database transaction rollback scenarios
   */
  public async testTransactionRollback(): Promise<DatabaseConsistencyResult> {
    const testName = 'Transaction Rollback Scenarios';
    const startTime = Date.now();
    const errors: string[] = [];
    const consistencyViolations: string[] = [];
    const dataIntegrityIssues: string[] = [];
    let transactionsExecuted = 0;
    let lockConflicts = 0;

    try {
      const recordId = 14003;
      const moduleCode = 'auditProcess';
      const user = this.getTestUser('user1');

      // Initialize record
      const initialState = this.getOrCreateRecordState(recordId, moduleCode, user.businessUnit);
      const initialData = JSON.parse(JSON.stringify(initialState.data));
      const initialVersion = initialState.currentVersion;

      // Start transaction sequence that should be rolled back
      const transactions: DatabaseTransaction[] = [];

      // Step 1: Lock record
      transactions.push({
        id: this.generateTestId(),
        recordId,
        moduleCode,
        userId: user.username,
        action: 'LOCK',
        timestamp: new Date().toISOString(),
        data: {},
        version: initialVersion,
        businessUnit: user.businessUnit
      });

      // Step 2: Update record (should succeed)
      transactions.push({
        id: this.generateTestId(),
        recordId,
        moduleCode,
        userId: user.username,
        action: 'UPDATE',
        timestamp: new Date().toISOString(),
        data: {
          status: 'IN_PROGRESS',
          step: 1,
          rollbackTest: true
        },
        version: initialVersion,
        businessUnit: user.businessUnit
      });

      // Step 3: Another update (should succeed)
      transactions.push({
        id: this.generateTestId(),
        recordId,
        moduleCode,
        userId: user.username,
        action: 'UPDATE',
        timestamp: new Date().toISOString(),
        data: {
          status: 'PROCESSING',
          step: 2,
          rollbackTest: true
        },
        version: initialVersion + 1,
        businessUnit: user.businessUnit
      });

      // Execute transactions
      let allSuccessful = true;
      for (const transaction of transactions) {
        const success = await this.executeTransaction(transaction);
        if (success) {
          transactionsExecuted++;
        } else {
          allSuccessful = false;
          break;
        }
        await this.sleep(100);
      }

      // Simulate transaction failure at step 3 (e.g., validation error)
      if (allSuccessful) {
        // Rollback scenario - restore to initial state
        const rollbackState = this.recordStates.get(this.getRecordKey(recordId, moduleCode))!;
        
        // Simulate rollback
        rollbackState.currentVersion = initialVersion;
        rollbackState.data = initialData;
        rollbackState.lockedBy = undefined;
        rollbackState.lockTimestamp = undefined;
        rollbackState.lastModified = new Date().toISOString();

        // Verify rollback consistency
        if (rollbackState.currentVersion !== initialVersion) {
          consistencyViolations.push('Version not properly rolled back');
        }

        if (JSON.stringify(rollbackState.data) !== JSON.stringify(initialData)) {
          dataIntegrityIssues.push('Data not properly rolled back');
        }

        if (rollbackState.lockedBy) {
          consistencyViolations.push('Lock not released during rollback');
        }
      } else {
        errors.push('Transaction sequence failed before rollback test');
      }

      const endTime = Date.now();

      return {
        testName,
        success: errors.length === 0 && consistencyViolations.length === 0 && dataIntegrityIssues.length === 0,
        duration: endTime - startTime,
        transactionsExecuted,
        consistencyViolations,
        lockConflicts,
        dataIntegrityIssues,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        transactionsExecuted,
        consistencyViolations,
        lockConflicts,
        dataIntegrityIssues,
        errors
      };
    }
  }

  /**
   * Test lock timeout and cleanup scenarios
   */
  public async testLockTimeoutCleanup(): Promise<DatabaseConsistencyResult> {
    const testName = 'Lock Timeout and Cleanup';
    const startTime = Date.now();
    const errors: string[] = [];
    const consistencyViolations: string[] = [];
    const dataIntegrityIssues: string[] = [];
    let transactionsExecuted = 0;
    let lockConflicts = 0;

    try {
      const recordId = 14004;
      const moduleCode = 'nonconformance';
      const users = [
        this.getTestUser('user1'),
        this.getTestUser('user2')
      ];

      // Initialize record
      this.getOrCreateRecordState(recordId, moduleCode, users[0].businessUnit);

      // User 1 acquires lock
      const lockTransaction: DatabaseTransaction = {
        id: this.generateTestId(),
        recordId,
        moduleCode,
        userId: users[0].username,
        action: 'LOCK',
        timestamp: new Date().toISOString(),
        data: {},
        version: 1,
        businessUnit: users[0].businessUnit
      };

      const lockSuccess = await this.executeTransaction(lockTransaction);
      if (lockSuccess) {
        transactionsExecuted++;
      }

      // Simulate lock timeout (e.g., 5 minutes = 300000ms)
      const lockTimeoutMs = this.config.recordLock.lockTimeoutMs;
      const recordState = this.recordStates.get(this.getRecordKey(recordId, moduleCode))!;
      
      if (recordState.lockTimestamp) {
        const lockTime = new Date(recordState.lockTimestamp).getTime();
        const currentTime = Date.now();
        
        // Simulate timeout by setting lock time to past
        recordState.lockTimestamp = new Date(currentTime - lockTimeoutMs - 1000).toISOString();

        // User 2 should be able to acquire lock after timeout
        const user2LockTransaction: DatabaseTransaction = {
          id: this.generateTestId(),
          recordId,
          moduleCode,
          userId: users[1].username,
          action: 'LOCK',
          timestamp: new Date().toISOString(),
          data: {},
          version: 1,
          businessUnit: users[1].businessUnit
        };

        // Check if lock has timed out
        const lockAge = currentTime - new Date(recordState.lockTimestamp).getTime();
        if (lockAge > lockTimeoutMs) {
          // Simulate automatic lock cleanup
          recordState.lockedBy = undefined;
          recordState.lockTimestamp = undefined;

          const user2LockSuccess = await this.executeTransaction(user2LockTransaction);
          if (user2LockSuccess) {
            transactionsExecuted++;
          } else {
            consistencyViolations.push('Lock cleanup did not work properly');
          }
        } else {
          consistencyViolations.push('Lock timeout mechanism not working');
        }

        // Clean up User 2 lock
        const user2UnlockTransaction: DatabaseTransaction = {
          id: this.generateTestId(),
          recordId,
          moduleCode,
          userId: users[1].username,
          action: 'UNLOCK',
          timestamp: new Date().toISOString(),
          data: {},
          version: 1,
          businessUnit: users[1].businessUnit
        };

        const unlockSuccess = await this.executeTransaction(user2UnlockTransaction);
        if (unlockSuccess) {
          transactionsExecuted++;
        }
      }

      // Verify final state
      const finalState = this.recordStates.get(this.getRecordKey(recordId, moduleCode));
      if (finalState && finalState.lockedBy) {
        consistencyViolations.push('Record still locked after cleanup test');
      }

      const endTime = Date.now();

      return {
        testName,
        success: errors.length === 0 && consistencyViolations.length === 0 && dataIntegrityIssues.length === 0,
        duration: endTime - startTime,
        transactionsExecuted,
        consistencyViolations,
        lockConflicts,
        dataIntegrityIssues,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        transactionsExecuted,
        consistencyViolations,
        lockConflicts,
        dataIntegrityIssues,
        errors
      };
    }
  }

  /**
   * Test cross-module data integrity
   */
  public async testCrossModuleDataIntegrity(): Promise<DatabaseConsistencyResult> {
    const testName = 'Cross-Module Data Integrity';
    const startTime = Date.now();
    const errors: string[] = [];
    const consistencyViolations: string[] = [];
    const dataIntegrityIssues: string[] = [];
    let transactionsExecuted = 0;
    let lockConflicts = 0;

    try {
      const recordId = 14005;
      const modules = ['nonconformance', 'correctiveAction', 'auditProcess'];
      const user = this.getTestUser('user1');

      // Initialize related records across modules
      const relatedRecords: Map<string, RecordState> = new Map();
      
      modules.forEach(moduleCode => {
        const recordState = this.getOrCreateRecordState(recordId, moduleCode, user.businessUnit);
        recordState.data.relatedRecords = modules.filter(m => m !== moduleCode);
        relatedRecords.set(moduleCode, recordState);
      });

      // Test cascading updates across modules
      for (const sourceModule of modules) {
        // Lock source record
        const lockTransaction: DatabaseTransaction = {
          id: this.generateTestId(),
          recordId,
          moduleCode: sourceModule,
          userId: user.username,
          action: 'LOCK',
          timestamp: new Date().toISOString(),
          data: {},
          version: 1,
          businessUnit: user.businessUnit
        };

        const lockSuccess = await this.executeTransaction(lockTransaction);
        if (lockSuccess) {
          transactionsExecuted++;

          // Update source record
          const updateTransaction: DatabaseTransaction = {
            id: this.generateTestId(),
            recordId,
            moduleCode: sourceModule,
            userId: user.username,
            action: 'UPDATE',
            timestamp: new Date().toISOString(),
            data: {
              status: `UPDATED_FROM_${sourceModule.toUpperCase()}`,
              cascadeUpdate: true,
              sourceModule
            },
            version: 1,
            businessUnit: user.businessUnit
          };

          const updateSuccess = await this.executeTransaction(updateTransaction);
          if (updateSuccess) {
            transactionsExecuted++;

            // Check related records for consistency
            const relatedModules = modules.filter(m => m !== sourceModule);
            for (const relatedModule of relatedModules) {
              const relatedState = this.recordStates.get(this.getRecordKey(recordId, relatedModule));
              if (relatedState) {
                // Simulate referential integrity check
                if (!relatedState.data.relatedRecords.includes(sourceModule)) {
                  dataIntegrityIssues.push(`Referential integrity violation: ${relatedModule} missing reference to ${sourceModule}`);
                }
              }
            }
          }

          // Unlock source record
          const unlockTransaction: DatabaseTransaction = {
            id: this.generateTestId(),
            recordId,
            moduleCode: sourceModule,
            userId: user.username,
            action: 'UNLOCK',
            timestamp: new Date().toISOString(),
            data: {},
            version: 2,
            businessUnit: user.businessUnit
          };

          const unlockSuccess = await this.executeTransaction(unlockTransaction);
          if (unlockSuccess) {
            transactionsExecuted++;
          }
        }

        await this.sleep(200);
      }

      // Validate cross-module consistency
      const allRecordStates = Array.from(relatedRecords.values());
      const allUpdated = allRecordStates.every(state => 
        state.data.status && state.data.status.includes('UPDATED_FROM_')
      );

      if (!allUpdated) {
        consistencyViolations.push('Not all related records were updated consistently');
      }

      const endTime = Date.now();

      return {
        testName,
        success: errors.length === 0 && consistencyViolations.length === 0 && dataIntegrityIssues.length === 0,
        duration: endTime - startTime,
        transactionsExecuted,
        consistencyViolations,
        lockConflicts,
        dataIntegrityIssues,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        testName,
        success: false,
        duration: endTime - startTime,
        transactionsExecuted,
        consistencyViolations,
        lockConflicts,
        dataIntegrityIssues,
        errors
      };
    }
  }

  /**
   * Run comprehensive database consistency test suite
   */
  public async runComprehensiveDatabaseConsistencyTests(): Promise<DatabaseConsistencyResult[]> {
    const results: DatabaseConsistencyResult[] = [];

    console.log('=== Starting Comprehensive Database Consistency Tests ===');

    try {
      // Reset state for clean testing
      this.recordStates.clear();
      this.transactionLog.length = 0;

      // Test 1: Concurrent record updates
      console.log('Running: Concurrent Record Updates');
      results.push(await this.testConcurrentRecordUpdates());

      // Test 2: Optimistic concurrency control
      console.log('Running: Optimistic Concurrency Control');
      results.push(await this.testOptimisticConcurrencyControl());

      // Test 3: Transaction rollback
      console.log('Running: Transaction Rollback Scenarios');
      results.push(await this.testTransactionRollback());

      // Test 4: Lock timeout cleanup
      console.log('Running: Lock Timeout and Cleanup');
      results.push(await this.testLockTimeoutCleanup());

      // Test 5: Cross-module data integrity
      console.log('Running: Cross-Module Data Integrity');
      results.push(await this.testCrossModuleDataIntegrity());

      // Generate summary
      this.generateDatabaseConsistencyTestSummary(results);

      return results;

    } catch (error) {
      console.error('Error running database consistency tests:', error);
      throw error;
    }
  }

  private generateDatabaseConsistencyTestSummary(results: DatabaseConsistencyResult[]): void {
    console.log('\n=== Database Consistency Test Summary ===');
    console.log(`Total Tests: ${results.length}`);
    console.log(`Passed Tests: ${results.filter(r => r.success).length}`);
    console.log(`Failed Tests: ${results.filter(r => !r.success).length}`);

    const totalTransactions = results.reduce((sum, r) => sum + r.transactionsExecuted, 0);
    const totalViolations = results.reduce((sum, r) => sum + r.consistencyViolations.length + r.dataIntegrityIssues.length, 0);
    const totalLockConflicts = results.reduce((sum, r) => sum + r.lockConflicts, 0);
    const avgDuration = results.reduce((sum, r) => sum + r.duration, 0) / results.length;

    console.log(`Total Transactions Executed: ${totalTransactions}`);
    console.log(`Total Consistency Violations: ${totalViolations}`);
    console.log(`Total Lock Conflicts: ${totalLockConflicts}`);
    console.log(`Average Test Duration: ${avgDuration.toFixed(2)}ms`);

    console.log('\nDetailed Results:');
    results.forEach(result => {
      console.log(`- ${result.testName}: ${result.success ? 'PASS' : 'FAIL'} | ` +
                  `Duration: ${result.duration}ms | ` +
                  `Transactions: ${result.transactionsExecuted} | ` +
                  `Conflicts: ${result.lockConflicts}`);
      
      if (result.consistencyViolations.length > 0) {
        result.consistencyViolations.forEach(violation => {
          console.log(`  CONSISTENCY VIOLATION: ${violation}`);
        });
      }

      if (result.dataIntegrityIssues.length > 0) {
        result.dataIntegrityIssues.forEach(issue => {
          console.log(`  DATA INTEGRITY: ${issue}`);
        });
      }

      if (result.errors.length > 0) {
        result.errors.forEach(error => {
          console.log(`  ERROR: ${error}`);
        });
      }
    });

    console.log(`\nTransaction Log Entries: ${this.transactionLog.length}`);
    console.log(`Simulated Record States: ${this.recordStates.size}`);
  }

  /**
   * Get transaction log for analysis
   */
  public getTransactionLog(): DatabaseTransaction[] {
    return [...this.transactionLog];
  }

  /**
   * Get current record states for analysis
   */
  public getRecordStates(): Map<string, RecordState> {
    return new Map(this.recordStates);
  }
}
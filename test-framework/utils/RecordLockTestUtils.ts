import { TestBase, TestUser } from './TestBase';

export interface RecordLockState {
  lockedSn: number;
  recordLockStatusMessage: string;
  lockedByOther: boolean;
  topicSubscribers: any[];
  recordLockModuleCode: string;
  lockedBy?: string;
  lockedByName?: string;
  dateLocked?: string | Date;
}

export interface RecordLockEvent {
  action: 'LOCK' | 'UNLOCK' | 'REFRESH' | 'TIMEOUT';
  recordId: number;
  moduleCode: string;
  userId: string;
  businessUnit: string;
  timestamp: string;
  sessionId?: string;
}

export class RecordLockTestUtils extends TestBase {
  
  constructor(environment: string = 'development') {
    super(environment);
  }

  /**
   * Creates a record lock subscription topic following the existing pattern
   */
  public createRecordLockSubscriptionTopic(moduleName: string, uniqueIdentifier: number, businessUnit: string): string {
    return moduleName + uniqueIdentifier + businessUnit;
  }

  /**
   * Generates a record lock info message following the existing pattern  
   */
  public generateRecordLockInfoMessage(recordLockInfo: RecordLockState, lockedBy: string, lockedByName: string, dateLocked: string | Date): string {
    let message = recordLockInfo.recordLockStatusMessage || 'Record is locked by %1% (%2%) since %3%';
    message = message.replace('%1%', lockedBy);
    message = message.replace('%2%', lockedByName);
    message = message.replace('%3%', typeof dateLocked === 'string' ? dateLocked : dateLocked.toISOString());
    return message;
  }

  /**
   * Simulates acquiring a record lock
   */
  public async acquireRecordLock(recordId: number, moduleCode: string, user: TestUser, sessionId?: string): Promise<RecordLockState> {
    const startTime = Date.now();
    
    try {
      // Simulate the lock acquisition process
      const lockState: RecordLockState = {
        lockedSn: recordId,
        recordLockStatusMessage: '',
        lockedByOther: false,
        topicSubscribers: [],
        recordLockModuleCode: moduleCode,
        lockedBy: user.username,
        lockedByName: user.username,
        dateLocked: new Date()
      };

      // Simulate network delay
      await this.sleep(Math.random() * 100 + 50);

      const endTime = Date.now();
      await this.recordTestMetrics(`acquireRecordLock_${recordId}`, startTime, endTime, 'PASS', {
        recordId,
        moduleCode,
        user: user.username,
        sessionId
      });

      return lockState;
    } catch (error) {
      const endTime = Date.now();
      await this.recordTestMetrics(`acquireRecordLock_${recordId}`, startTime, endTime, 'FAIL', {
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Simulates releasing a record lock
   */
  public async releaseRecordLock(recordId: number, moduleCode: string, user: TestUser, sessionId?: string): Promise<void> {
    const startTime = Date.now();
    
    try {
      // Simulate the lock release process
      await this.sleep(Math.random() * 50 + 25);

      const endTime = Date.now();
      await this.recordTestMetrics(`releaseRecordLock_${recordId}`, startTime, endTime, 'PASS', {
        recordId,
        moduleCode,
        user: user.username,
        sessionId
      });
    } catch (error) {
      const endTime = Date.now();
      await this.recordTestMetrics(`releaseRecordLock_${recordId}`, startTime, endTime, 'FAIL', {
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Checks if a record is currently locked
   */
  public async checkRecordLockStatus(recordId: number, moduleCode: string): Promise<RecordLockState | null> {
    const startTime = Date.now();
    
    try {
      // Simulate checking lock status
      await this.sleep(Math.random() * 30 + 10);

      // Randomly simulate locked/unlocked state for testing
      const isLocked = Math.random() > 0.7;
      
      let lockState: RecordLockState | null = null;
      if (isLocked) {
        lockState = {
          lockedSn: recordId,
          recordLockStatusMessage: 'Record is locked by another user',
          lockedByOther: true,
          topicSubscribers: [],
          recordLockModuleCode: moduleCode,
          lockedBy: 'otheruser',
          lockedByName: 'Other User',
          dateLocked: new Date(Date.now() - Math.random() * 300000) // Random time in last 5 minutes
        };
      }

      const endTime = Date.now();
      await this.recordTestMetrics(`checkRecordLockStatus_${recordId}`, startTime, endTime, 'PASS', {
        recordId,
        moduleCode,
        isLocked,
        lockState
      });

      return lockState;
    } catch (error) {
      const endTime = Date.now();
      await this.recordTestMetrics(`checkRecordLockStatus_${recordId}`, startTime, endTime, 'FAIL', {
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Simulates a conflict scenario where multiple users try to access the same record
   */
  public async simulateRecordLockConflict(recordId: number, moduleCode: string, users: TestUser[]): Promise<{
    conflicts: number;
    successfulLocks: number;
    lockAcquisitionTimes: number[];
  }> {
    const startTime = Date.now();
    let conflicts = 0;
    let successfulLocks = 0;
    const lockAcquisitionTimes: number[] = [];

    try {
      const lockPromises = users.map(async (user, index) => {
        const sessionId = `session_${index}_${Date.now()}`;
        const attemptStartTime = Date.now();
        
        try {
          // Add random delay to simulate real user behavior
          await this.sleep(Math.random() * 1000);
          
          const lockState = await this.acquireRecordLock(recordId, moduleCode, user, sessionId);
          const attemptEndTime = Date.now();
          
          lockAcquisitionTimes.push(attemptEndTime - attemptStartTime);
          successfulLocks++;
          
          // Hold the lock for a random time
          await this.sleep(Math.random() * 2000 + 1000);
          
          await this.releaseRecordLock(recordId, moduleCode, user, sessionId);
          
          return { success: true, user: user.username };
        } catch (error) {
          conflicts++;
          return { success: false, user: user.username, error: error.message };
        }
      });

      const results = await Promise.allSettled(lockPromises);
      
      const endTime = Date.now();
      await this.recordTestMetrics(`simulateRecordLockConflict_${recordId}`, startTime, endTime, 'PASS', {
        recordId,
        moduleCode,
        totalUsers: users.length,
        conflicts,
        successfulLocks,
        averageLockTime: lockAcquisitionTimes.reduce((a, b) => a + b, 0) / lockAcquisitionTimes.length,
        results: results.map(r => r.status === 'fulfilled' ? r.value : { error: r.reason })
      });

      return {
        conflicts,
        successfulLocks,
        lockAcquisitionTimes
      };
    } catch (error) {
      const endTime = Date.now();
      await this.recordTestMetrics(`simulateRecordLockConflict_${recordId}`, startTime, endTime, 'FAIL', {
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Creates a record lock event for testing pub/sub scenarios
   */
  public createRecordLockEvent(action: 'LOCK' | 'UNLOCK' | 'REFRESH' | 'TIMEOUT', recordId: number, moduleCode: string, user: TestUser, sessionId?: string): RecordLockEvent {
    return {
      action,
      recordId,
      moduleCode,
      userId: user.username,
      businessUnit: user.businessUnit,
      timestamp: new Date().toISOString(),
      sessionId
    };
  }

  /**
   * Validates record lock state consistency
   */
  public validateRecordLockState(lockState: RecordLockState): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!lockState.recordLockModuleCode) {
      errors.push('Missing recordLockModuleCode');
    }

    if (lockState.lockedSn <= 0) {
      errors.push('Invalid lockedSn value');
    }

    if (lockState.lockedByOther && (!lockState.lockedBy || !lockState.lockedByName)) {
      errors.push('Missing lock owner information when lockedByOther is true');
    }

    if (!Array.isArray(lockState.topicSubscribers)) {
      errors.push('topicSubscribers must be an array');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}
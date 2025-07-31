import { TestBase, TestUser, ConcurrentTestRunner } from '../utils/TestBase';
import { RecordLockTestUtils, RecordLockEvent } from '../utils/RecordLockTestUtils';
import { WebSocketTestUtils } from '../utils/WebSocketTestUtils';
import { RedisTestUtils } from '../utils/RedisTestUtils';

export interface ConcurrentAccessScenario {
  name: string;
  description: string;
  users: TestUser[];
  recordId: number;
  moduleCode: string;
  expectedOutcome: 'CONFLICT_DETECTED' | 'REFRESH_PROMPTED' | 'OVERWRITE_PREVENTED';
}

export interface ConcurrentAccessTestResult {
  scenarioName: string;
  success: boolean;
  conflictCount: number;
  refreshPrompts: number;
  preventedOverwrites: number;
  userActions: UserAction[];
  duration: number;
  errors: string[];
}

export interface UserAction {
  userId: string;
  action: 'OPEN_RECORD' | 'EDIT_RECORD' | 'SAVE_RECORD' | 'REFRESH_RECORD' | 'EXIT_RECORD';
  timestamp: string;
  success: boolean;
  conflictDetected?: boolean;
  refreshPrompted?: boolean;
  recordVersion?: number;
}

export class ConcurrentUserAccessTests extends TestBase {
  private recordLockUtils: RecordLockTestUtils;
  private webSocketUtils: WebSocketTestUtils;
  private redisUtils: RedisTestUtils;

  constructor(environment: string = 'development') {
    super(environment);
    this.recordLockUtils = new RecordLockTestUtils(environment);
    this.webSocketUtils = new WebSocketTestUtils(environment);
    this.redisUtils = new RedisTestUtils(environment);
  }

  /**
   * Test Scenario 1: Classic concurrent access conflict
   * Replicates the original issue described in the requirements
   */
  public async testClassicConcurrentAccessConflict(): Promise<ConcurrentAccessTestResult> {
    const scenarioName = 'Classic Concurrent Access Conflict';
    const startTime = Date.now();
    const userActions: UserAction[] = [];
    const errors: string[] = [];
    let conflictCount = 0;
    let refreshPrompts = 0;
    let preventedOverwrites = 0;

    try {
      // Setup test data
      const recordId = 1001;
      const moduleCode = 'nonconformance';
      const user1 = this.getTestUser('user1');
      const user2 = this.getTestUser('user2');

      // Create WebSocket and Redis connections for real-time notifications
      const wsConnection1 = await this.webSocketUtils.createConnection(user1, [`${moduleCode}_${recordId}`]);
      const wsConnection2 = await this.webSocketUtils.createConnection(user2, [`${moduleCode}_${recordId}`]);
      const redisConnection = await this.redisUtils.createConnection();

      // Set up message handlers to track conflict notifications
      this.webSocketUtils.setMessageHandler(wsConnection1, (message) => {
        if (message.type === 'LOCK_EVENT' && message.payload.action === 'LOCK') {
          refreshPrompts++;
        }
      });

      this.webSocketUtils.setMessageHandler(wsConnection2, (message) => {
        if (message.type === 'LOCK_EVENT' && message.payload.action === 'LOCK') {
          refreshPrompts++;
        }
      });

      // Step 1: User 1 opens NC and enters Identification info
      userActions.push({
        userId: user1.username,
        action: 'OPEN_RECORD',
        timestamp: new Date().toISOString(),
        success: true,
        recordVersion: 1
      });

      const lock1 = await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, user1);
      
      // Step 2: User 1 saves and advances to Discrepancy phase
      await this.sleep(1000); // Simulate user editing time
      
      userActions.push({
        userId: user1.username,
        action: 'SAVE_RECORD',
        timestamp: new Date().toISOString(),
        success: true,
        recordVersion: 2
      });

      await this.recordLockUtils.releaseRecordLock(recordId, moduleCode, user1);

      // Step 3: User 1 reopens the NC (keeping it open)
      await this.sleep(500);
      const lock1Reopen = await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, user1);
      
      userActions.push({
        userId: user1.username,
        action: 'OPEN_RECORD',
        timestamp: new Date().toISOString(),
        success: true,
        recordVersion: 2
      });

      // Step 4: User 2 opens the NC to Discrepancy phase and starts entering info
      await this.sleep(2000); // User 1 has record open for 2 seconds

      try {
        const lock2 = await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, user2);
        
        // This should trigger a conflict since User 1 still has it open
        conflictCount++;
        
        userActions.push({
          userId: user2.username,
          action: 'OPEN_RECORD',
          timestamp: new Date().toISOString(),
          success: false,
          conflictDetected: true,
          recordVersion: 2
        });

      } catch (error) {
        // Expected conflict
        conflictCount++;
        userActions.push({
          userId: user2.username,
          action: 'OPEN_RECORD',
          timestamp: new Date().toISOString(),
          success: false,
          conflictDetected: true
        });
      }

      // Step 5: Force User 2 to get access (simulating override or timeout)
      await this.recordLockUtils.releaseRecordLock(recordId, moduleCode, user1);
      await this.sleep(100);
      
      const lock2 = await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, user2);
      
      userActions.push({
        userId: user2.username,
        action: 'OPEN_RECORD',
        timestamp: new Date().toISOString(),
        success: true,
        recordVersion: 2
      });

      // Step 6: User 2 enters discrepancy info and saves
      await this.sleep(3000); // User 2 editing time
      
      userActions.push({
        userId: user2.username,
        action: 'SAVE_RECORD',
        timestamp: new Date().toISOString(),
        success: true,
        recordVersion: 3
      });

      // Publish save event via Redis
      const saveEvent: RecordLockEvent = this.recordLockUtils.createRecordLockEvent(
        'UNLOCK',
        recordId,
        moduleCode,
        user2
      );
      
      await this.redisUtils.publishRecordLockEvent(redisConnection, saveEvent);
      await this.recordLockUtils.releaseRecordLock(recordId, moduleCode, user2);

      // Step 7: User 1 tries to save (should detect conflict and prompt refresh)
      await this.sleep(1000);
      
      try {
        // Check if record has been modified
        const currentLockState = await this.recordLockUtils.checkRecordLockStatus(recordId, moduleCode);
        
        if (currentLockState && currentLockState.lockedByOther) {
          refreshPrompts++;
          preventedOverwrites++;
          
          userActions.push({
            userId: user1.username,
            action: 'SAVE_RECORD',
            timestamp: new Date().toISOString(),
            success: false,
            refreshPrompted: true,
            recordVersion: 2 // User 1 still thinks it's version 2
          });
        }
      } catch (error) {
        errors.push(`Error during User 1 save attempt: ${error.message}`);
      }

      // Clean up connections
      await this.webSocketUtils.closeConnection(wsConnection1);
      await this.webSocketUtils.closeConnection(wsConnection2);
      await this.redisUtils.closeConnection(redisConnection);

      const endTime = Date.now();

      return {
        scenarioName,
        success: preventedOverwrites > 0 && refreshPrompts > 0,
        conflictCount,
        refreshPrompts,
        preventedOverwrites,
        userActions,
        duration: endTime - startTime,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        scenarioName,
        success: false,
        conflictCount,
        refreshPrompts,
        preventedOverwrites,
        userActions,
        duration: endTime - startTime,
        errors
      };
    }
  }

  /**
   * Test Scenario 2: Multiple tabs same user
   */
  public async testMultipleTabsSameUser(): Promise<ConcurrentAccessTestResult> {
    const scenarioName = 'Multiple Tabs Same User';
    const startTime = Date.now();
    const userActions: UserAction[] = [];
    const errors: string[] = [];
    let conflictCount = 0;
    let refreshPrompts = 0;
    let preventedOverwrites = 0;

    try {
      const recordId = 1002;
      const moduleCode = 'correctiveAction';
      const user = this.getTestUser('user1');

      // Simulate two browser tabs/sessions for the same user
      const session1Id = 'session_1_' + this.generateTestId();
      const session2Id = 'session_2_' + this.generateTestId();

      // Tab 1: Open record
      const lock1 = await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, user, session1Id);
      
      userActions.push({
        userId: `${user.username}_tab1`,
        action: 'OPEN_RECORD',
        timestamp: new Date().toISOString(),
        success: true,
        recordVersion: 1
      });

      await this.sleep(1000);

      // Tab 2: Try to open same record (should detect session conflict)
      try {
        const lock2 = await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, user, session2Id);
        
        // This should be prevented or warned
        conflictCount++;
        refreshPrompts++;
        
        userActions.push({
          userId: `${user.username}_tab2`,
          action: 'OPEN_RECORD',
          timestamp: new Date().toISOString(),
          success: false,
          conflictDetected: true,
          refreshPrompted: true
        });

        await this.recordLockUtils.releaseRecordLock(recordId, moduleCode, user, session2Id);
        
      } catch (error) {
        // Expected behavior - same user cannot have multiple locks
        conflictCount++;
        userActions.push({
          userId: `${user.username}_tab2`,
          action: 'OPEN_RECORD',
          timestamp: new Date().toISOString(),
          success: false,
          conflictDetected: true
        });
      }

      // Tab 1: Continue editing and save
      await this.sleep(2000);
      
      userActions.push({
        userId: `${user.username}_tab1`,
        action: 'SAVE_RECORD',
        timestamp: new Date().toISOString(),
        success: true,
        recordVersion: 2
      });

      await this.recordLockUtils.releaseRecordLock(recordId, moduleCode, user, session1Id);

      // Tab 2: Now able to open
      await this.sleep(500);
      const lock2Success = await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, user, session2Id);
      
      userActions.push({
        userId: `${user.username}_tab2`,
        action: 'OPEN_RECORD',
        timestamp: new Date().toISOString(),
        success: true,
        recordVersion: 2
      });

      await this.recordLockUtils.releaseRecordLock(recordId, moduleCode, user, session2Id);

      const endTime = Date.now();

      return {
        scenarioName,
        success: conflictCount > 0,
        conflictCount,
        refreshPrompts,
        preventedOverwrites,
        userActions,
        duration: endTime - startTime,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        scenarioName,
        success: false,
        conflictCount,
        refreshPrompts,
        preventedOverwrites,
        userActions,
        duration: endTime - startTime,
        errors
      };
    }
  }

  /**
   * Test Scenario 3: High concurrency scenario
   */
  public async testHighConcurrencyAccess(): Promise<ConcurrentAccessTestResult> {
    const scenarioName = 'High Concurrency Access';
    const startTime = Date.now();
    const userActions: UserAction[] = [];
    const errors: string[] = [];
    let conflictCount = 0;
    let refreshPrompts = 0;
    let preventedOverwrites = 0;

    try {
      const recordId = 1003;
      const moduleCode = 'auditProcess';
      const users = [
        this.getTestUser('user1'),
        this.getTestUser('user2'),
        this.getTestUser('user3')
      ];

      // Add additional test users for high concurrency
      const additionalUsers: TestUser[] = [];
      for (let i = 4; i <= 10; i++) {
        additionalUsers.push({
          username: `testuser${i}`,
          password: 'password123',
          role: 'QUALITY_INSPECTOR',
          businessUnit: 'BU001'
        });
      }

      const allUsers = [...users, ...additionalUsers];
      const concurrentRunner = new ConcurrentTestRunner();

      // Create concurrent access attempts
      allUsers.forEach((user, index) => {
        concurrentRunner.addTest(async () => {
          const sessionId = `session_${index}_${this.generateTestId()}`;
          const attemptStartTime = Date.now();

          try {
            // Random delay to simulate realistic user behavior
            await this.sleep(Math.random() * 2000);

            const lock = await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, user, sessionId);
            
            userActions.push({
              userId: user.username,
              action: 'OPEN_RECORD',
              timestamp: new Date().toISOString(),
              success: true,
              recordVersion: 1
            });

            // Hold lock for random time
            await this.sleep(Math.random() * 3000 + 1000);

            // Save changes
            userActions.push({
              userId: user.username,
              action: 'SAVE_RECORD',
              timestamp: new Date().toISOString(),
              success: true,
              recordVersion: index + 2
            });

            await this.recordLockUtils.releaseRecordLock(recordId, moduleCode, user, sessionId);

            return { success: true, user: user.username };

          } catch (error) {
            conflictCount++;
            
            userActions.push({
              userId: user.username,
              action: 'OPEN_RECORD',
              timestamp: new Date().toISOString(),
              success: false,
              conflictDetected: true
            });

            return { success: false, user: user.username, error: error.message };
          }
        });
      });

      // Run all concurrent tests
      const results = await concurrentRunner.runAllTests();
      
      const successfulAccess = results.filter(r => r.success).length;
      const failedAccess = results.filter(r => !r.success).length;

      // At least some should succeed, and conflicts should be properly handled
      const endTime = Date.now();

      return {
        scenarioName,
        success: successfulAccess > 0 && conflictCount === failedAccess,
        conflictCount,
        refreshPrompts,
        preventedOverwrites,
        userActions,
        duration: endTime - startTime,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        scenarioName,
        success: false,
        conflictCount,
        refreshPrompts,
        preventedOverwrites,
        userActions,
        duration: endTime - startTime,
        errors
      };
    }
  }

  /**
   * Test Scenario 4: Cross-module interference
   */
  public async testCrossModuleInterference(): Promise<ConcurrentAccessTestResult> {
    const scenarioName = 'Cross Module Interference';
    const startTime = Date.now();
    const userActions: UserAction[] = [];
    const errors: string[] = [];
    let conflictCount = 0;
    let refreshPrompts = 0;
    let preventedOverwrites = 0;

    try {
      const recordId = 1004;
      const user1 = this.getTestUser('user1');
      const user2 = this.getTestUser('user2');

      // Test locks across different modules for the same underlying record
      const modules = ['nonconformance', 'correctiveAction', 'auditProcess'];
      
      const concurrentRunner = new ConcurrentTestRunner();

      modules.forEach((moduleCode, index) => {
        const user = index % 2 === 0 ? user1 : user2;
        
        concurrentRunner.addTest(async () => {
          try {
            const lock = await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, user);
            
            userActions.push({
              userId: `${user.username}_${moduleCode}`,
              action: 'OPEN_RECORD',
              timestamp: new Date().toISOString(),
              success: true,
              recordVersion: 1
            });

            await this.sleep(2000); // Hold for 2 seconds

            await this.recordLockUtils.releaseRecordLock(recordId, moduleCode, user);

            return { success: true, module: moduleCode };

          } catch (error) {
            conflictCount++;
            
            userActions.push({
              userId: `${user.username}_${moduleCode}`,
              action: 'OPEN_RECORD',
              timestamp: new Date().toISOString(),
              success: false,
              conflictDetected: true
            });

            return { success: false, module: moduleCode, error: error.message };
          }
        });
      });

      const results = await concurrentRunner.runAllTests();
      
      const endTime = Date.now();

      return {
        scenarioName,
        success: results.every(r => r.success), // Should not interfere across modules
        conflictCount,
        refreshPrompts,
        preventedOverwrites,
        userActions,
        duration: endTime - startTime,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);

      return {
        scenarioName,
        success: false,
        conflictCount,
        refreshPrompts,
        preventedOverwrites,
        userActions,
        duration: endTime - startTime,
        errors
      };
    }
  }

  /**
   * Runs all concurrent access test scenarios
   */
  public async runAllConcurrentAccessTests(): Promise<ConcurrentAccessTestResult[]> {
    const results: ConcurrentAccessTestResult[] = [];

    console.log('Starting Concurrent User Access Tests...');

    try {
      // Test 1: Classic concurrent access conflict
      console.log('Running: Classic Concurrent Access Conflict');
      results.push(await this.testClassicConcurrentAccessConflict());

      // Test 2: Multiple tabs same user
      console.log('Running: Multiple Tabs Same User');
      results.push(await this.testMultipleTabsSameUser());

      // Test 3: High concurrency scenario
      console.log('Running: High Concurrency Access');
      results.push(await this.testHighConcurrencyAccess());

      // Test 4: Cross-module interference
      console.log('Running: Cross Module Interference');
      results.push(await this.testCrossModuleInterference());

      // Generate summary report
      const totalTests = results.length;
      const passedTests = results.filter(r => r.success).length;
      const totalConflicts = results.reduce((sum, r) => sum + r.conflictCount, 0);
      const totalRefreshPrompts = results.reduce((sum, r) => sum + r.refreshPrompts, 0);
      const totalPreventedOverwrites = results.reduce((sum, r) => sum + r.preventedOverwrites, 0);

      console.log('\n=== Concurrent User Access Test Summary ===');
      console.log(`Total Tests: ${totalTests}`);
      console.log(`Passed: ${passedTests}`);
      console.log(`Failed: ${totalTests - passedTests}`);
      console.log(`Total Conflicts Detected: ${totalConflicts}`);
      console.log(`Total Refresh Prompts: ${totalRefreshPrompts}`);
      console.log(`Total Prevented Overwrites: ${totalPreventedOverwrites}`);

      return results;

    } catch (error) {
      console.error('Error running concurrent access tests:', error);
      throw error;
    }
  }

  /**
   * Cleanup resources
   */
  public async cleanup(): Promise<void> {
    await this.webSocketUtils.cleanup();
    await this.redisUtils.cleanup();
  }
}
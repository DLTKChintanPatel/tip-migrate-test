import { TestBase, TestUser } from '../utils/TestBase';
import { RecordLockTestUtils, RecordLockEvent } from '../utils/RecordLockTestUtils';
import { WebSocketTestUtils } from '../utils/WebSocketTestUtils';

export interface ConflictScenario {
  name: string;
  description: string;
  users: TestUser[];
  recordId: number;
  moduleCode: string;
  conflictType: 'SIMULTANEOUS_EDIT' | 'STALE_DATA' | 'LOCK_TIMEOUT' | 'BUSINESS_RULE';
  expectedResolution: 'MERGE' | 'PROMPT_REFRESH' | 'REJECT_CHANGE' | 'ESCALATE';
}

export interface ConflictResolutionResult {
  scenarioName: string;
  success: boolean;
  conflictDetected: boolean;
  resolutionApplied: string;
  userNotified: boolean;
  dataPreserved: boolean;
  duration: number;
  errors: string[];
}

export class ConflictResolutionTests extends TestBase {
  private recordLockUtils: RecordLockTestUtils;
  private webSocketUtils: WebSocketTestUtils;

  constructor(environment: string = 'development') {
    super(environment);
    this.recordLockUtils = new RecordLockTestUtils(environment);
    this.webSocketUtils = new WebSocketTestUtils(environment);
  }

  public async testSimultaneousEditConflict(): Promise<ConflictResolutionResult> {
    const scenarioName = 'Simultaneous Edit Conflict';
    const startTime = Date.now();
    const errors: string[] = [];
    let conflictDetected = false;
    let resolutionApplied = 'NONE';
    let userNotified = false;
    let dataPreserved = true;

    try {
      const recordId = 15001;
      const moduleCode = 'nonconformance';
      const users = [this.getTestUser('user1'), this.getTestUser('user2')];

      // Create WebSocket connections for notifications
      const wsConnections = await Promise.all(
        users.map(user => this.webSocketUtils.createConnection(user, [`${moduleCode}_${recordId}`]))
      );

      // Set up conflict detection handlers
      wsConnections.forEach((connectionId, index) => {
        this.webSocketUtils.setMessageHandler(connectionId, (message) => {
          if (message.type === 'LOCK_EVENT' && message.payload.action === 'CONFLICT') {
            conflictDetected = true;
            userNotified = true;
          }
        });
      });

      // User 1 acquires lock and starts editing
      await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, users[0]);
      
      // User 2 attempts to acquire lock (conflict)
      try {
        await this.recordLockUtils.acquireRecordLock(recordId, moduleCode, users[1]);
      } catch (error) {
        conflictDetected = true;
        resolutionApplied = 'PROMPT_REFRESH';
      }

      // Clean up
      await this.recordLockUtils.releaseRecordLock(recordId, moduleCode, users[0]);
      for (const connectionId of wsConnections) {
        await this.webSocketUtils.closeConnection(connectionId);
      }

      const endTime = Date.now();
      return {
        scenarioName,
        success: conflictDetected && resolutionApplied !== 'NONE',
        conflictDetected,
        resolutionApplied,
        userNotified,
        dataPreserved,
        duration: endTime - startTime,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);
      return {
        scenarioName,
        success: false,
        conflictDetected,
        resolutionApplied,
        userNotified,
        dataPreserved: false,
        duration: endTime - startTime,
        errors
      };
    }
  }

  public async runAllConflictResolutionTests(): Promise<ConflictResolutionResult[]> {
    const results: ConflictResolutionResult[] = [];
    
    console.log('=== Starting Conflict Resolution Tests ===');
    
    results.push(await this.testSimultaneousEditConflict());
    
    console.log(`Conflict Resolution Tests: ${results.filter(r => r.success).length}/${results.length} passed`);
    return results;
  }

  public async cleanup(): Promise<void> {
    await this.webSocketUtils.cleanup();
  }
}
import { TestBase, TestUser } from '../utils/TestBase';
import { RecordLockTestUtils } from '../utils/RecordLockTestUtils';
import { WebSocketTestUtils } from '../utils/WebSocketTestUtils';

export interface SecurityTestResult {
  testName: string;
  success: boolean;
  vulnerabilitiesFound: string[];
  authenticationTests: number;
  authorizationTests: number;
  securityViolations: string[];
  duration: number;
  errors: string[];
}

export class SecurityTests extends TestBase {
  private recordLockUtils: RecordLockTestUtils;
  private webSocketUtils: WebSocketTestUtils;

  constructor(environment: string = 'development') {
    super(environment);
    this.recordLockUtils = new RecordLockTestUtils(environment);
    this.webSocketUtils = new WebSocketTestUtils(environment);
  }

  public async testAuthenticationSecurity(): Promise<SecurityTestResult> {
    const testName = 'Authentication Security Tests';
    const startTime = Date.now();
    const errors: string[] = [];
    const vulnerabilitiesFound: string[] = [];
    const securityViolations: string[] = [];
    let authenticationTests = 0;
    let authorizationTests = 0;

    try {
      // Test 1: Valid user authentication
      authenticationTests++;
      const validUser = this.getTestUser('user1');
      
      try {
        const connectionId = await this.webSocketUtils.createConnection(validUser);
        await this.webSocketUtils.closeConnection(connectionId);
      } catch (error) {
        securityViolations.push('Valid user authentication failed');
      }

      // Test 2: Invalid user rejection
      authenticationTests++;
      const invalidUser: TestUser = {
        username: 'hacker',
        password: 'invalid',
        role: 'ADMIN',
        businessUnit: 'HACK001'
      };

      try {
        await this.webSocketUtils.createConnection(invalidUser);
        vulnerabilitiesFound.push('Invalid user was allowed to connect');
      } catch (error) {
        // Expected behavior
      }

      // Test 3: Cross-business unit access control
      authorizationTests++;
      const user1 = this.getTestUser('user1'); // BU001
      const user3 = this.getTestUser('user3'); // BU002

      try {
        await this.recordLockUtils.acquireRecordLock(16001, 'nonconformance', user1);
        
        // User3 from different BU should not access BU001 records
        try {
          await this.recordLockUtils.acquireRecordLock(16001, 'nonconformance', user3);
          vulnerabilitiesFound.push('Cross-business unit unauthorized access allowed');
        } catch (error) {
          // Expected behavior
        }

        await this.recordLockUtils.releaseRecordLock(16001, 'nonconformance', user1);
      } catch (error) {
        errors.push(`Authorization test error: ${error.message}`);
      }

      const endTime = Date.now();
      return {
        testName,
        success: vulnerabilitiesFound.length === 0 && securityViolations.length === 0,
        vulnerabilitiesFound,
        authenticationTests,
        authorizationTests,
        securityViolations,
        duration: endTime - startTime,
        errors
      };

    } catch (error) {
      const endTime = Date.now();
      errors.push(error.message);
      return {
        testName,
        success: false,
        vulnerabilitiesFound,
        authenticationTests,
        authorizationTests,
        securityViolations,
        duration: endTime - startTime,
        errors
      };
    }
  }

  public async runAllSecurityTests(): Promise<SecurityTestResult[]> {
    const results: SecurityTestResult[] = [];
    
    console.log('=== Starting Security Tests ===');
    
    results.push(await this.testAuthenticationSecurity());
    
    console.log(`Security Tests: ${results.filter(r => r.success).length}/${results.length} passed`);
    return results;
  }

  public async cleanup(): Promise<void> {
    await this.webSocketUtils.cleanup();
  }
}
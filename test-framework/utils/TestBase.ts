import fs from 'fs';
import path from 'path';

export interface TestConfig {
  environments: {
    [key: string]: EnvironmentConfig;
  };
  testUsers: {
    [key: string]: TestUser;
  };
  testData: {
    nonConformances: NonConformanceTestData[];
  };
  recordLock: RecordLockConfig;
  performance: PerformanceConfig;
  browser: BrowserConfig;
}

export interface EnvironmentConfig {
  baseUrl: string;
  webSocketUrl: string;
  redisUrl: string;
  databaseUrl: string;
  maxConcurrentUsers: number;
  testTimeoutMs: number;
}

export interface TestUser {
  username: string;
  password: string;
  role: string;
  businessUnit: string;
}

export interface NonConformanceTestData {
  id: string;
  partNumber: string;
  description: string;
  status: string;
}

export interface RecordLockConfig {
  lockTimeoutMs: number;
  refreshIntervalMs: number;
  redisChannel: string;
  modules: string[];
}

export interface PerformanceConfig {
  concurrencyLevels: number[];
  rampUpTimeMs: number;
  sustainTimeMs: number;
  rampDownTimeMs: number;
}

export interface BrowserConfig {
  browsers: string[];
  viewports: { width: number; height: number }[];
}

export class TestBase {
  protected config: TestConfig;
  protected environment: string;
  protected testResults: TestResult[] = [];

  constructor(environment: string = 'development') {
    this.environment = environment;
    this.loadConfig();
  }

  private loadConfig(): void {
    const configPath = path.join(__dirname, '../config/test-config.json');
    const configContent = fs.readFileSync(configPath, 'utf-8');
    this.config = JSON.parse(configContent);
  }

  protected getEnvironmentConfig(): EnvironmentConfig {
    return this.config.environments[this.environment];
  }

  protected getTestUser(userKey: string): TestUser {
    return this.config.testUsers[userKey];
  }

  protected async sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  protected generateTestId(): string {
    return `test_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  protected logResult(result: TestResult): void {
    this.testResults.push(result);
    console.log(`[${result.timestamp}] ${result.testName}: ${result.status} - ${result.message}`);
    if (result.error) {
      console.error('Error:', result.error);
    }
  }

  protected async recordTestMetrics(testName: string, startTime: number, endTime: number, status: 'PASS' | 'FAIL', additionalData?: any): Promise<void> {
    const duration = endTime - startTime;
    const result: TestResult = {
      testId: this.generateTestId(),
      testName,
      status,
      duration,
      timestamp: new Date().toISOString(),
      message: `Test completed in ${duration}ms`,
      additionalData
    };
    this.logResult(result);
  }

  public getTestResults(): TestResult[] {
    return this.testResults;
  }

  public async generateTestReport(): Promise<string> {
    const reportPath = path.join(__dirname, '../reports', `test-report-${Date.now()}.json`);
    
    const report = {
      environment: this.environment,
      timestamp: new Date().toISOString(),
      totalTests: this.testResults.length,
      passedTests: this.testResults.filter(r => r.status === 'PASS').length,
      failedTests: this.testResults.filter(r => r.status === 'FAIL').length,
      averageDuration: this.testResults.reduce((sum, r) => sum + r.duration, 0) / this.testResults.length,
      results: this.testResults
    };

    fs.mkdirSync(path.dirname(reportPath), { recursive: true });
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    
    return reportPath;
  }
}

export interface TestResult {
  testId: string;
  testName: string;
  status: 'PASS' | 'FAIL';
  duration: number;
  timestamp: string;
  message: string;
  error?: string;
  additionalData?: any;
}

export class ConcurrentTestRunner {
  private testPromises: Promise<any>[] = [];

  public addTest(testFunction: () => Promise<any>): void {
    this.testPromises.push(testFunction());
  }

  public async runAllTests(): Promise<any[]> {
    return Promise.all(this.testPromises);
  }

  public async runTestsWithDelay(delayMs: number = 1000): Promise<any[]> {
    const results: any[] = [];
    for (const testPromise of this.testPromises) {
      results.push(await testPromise);
      if (delayMs > 0) {
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }
    return results;
  }
}

export function generateRandomString(length: number = 10): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function formatTestDuration(milliseconds: number): string {
  if (milliseconds < 1000) {
    return `${milliseconds}ms`;
  } else if (milliseconds < 60000) {
    return `${(milliseconds / 1000).toFixed(2)}s`;
  } else {
    return `${(milliseconds / 60000).toFixed(2)}m`;
  }
}
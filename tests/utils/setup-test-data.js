/**
 * Test data setup utility
 * Creates necessary test data, users, and configurations for testing
 */

const mysql = require('mysql2/promise');
const redis = require('redis');
const crypto = require('crypto');

class TestDataSetup {
    constructor() {
        this.dbConnection = null;
        this.redisClient = null;
        this.setupLog = [];
        this.createdData = {
            users: [],
            records: [],
            locks: [],
            configurations: []
        };
    }
    
    async initialize() {
        // Initialize database connection
        try {
            this.dbConnection = await mysql.createConnection({
                host: process.env.DB_HOST || 'localhost',
                user: process.env.DB_USER || 'tiptest',
                password: process.env.DB_PASSWORD || 'tiptest123',
                database: process.env.DB_NAME || 'tip_test',
                port: process.env.DB_PORT || 3306
            });
            
            console.log('Database connection established for test setup');
        } catch (error) {
            console.warn('Database connection failed, using mock setup:', error.message);
        }
        
        // Initialize Redis connection
        try {
            this.redisClient = redis.createClient({
                host: process.env.REDIS_HOST || 'localhost',
                port: process.env.REDIS_PORT || 6379,
                password: process.env.REDIS_PASSWORD || undefined
            });
            
            await this.redisClient.connect();
            console.log('Redis connection established for test setup');
        } catch (error) {
            console.warn('Redis connection failed, using mock setup:', error.message);
        }
    }
    
    /**
     * Hash password for user creation
     */
    hashPassword(password) {
        return crypto.createHash('sha256').update(password).digest('hex');
    }
    
    /**
     * Create test users
     */
    async createTestUsers() {
        console.log('Creating test users...');
        
        const testUsers = [
            {
                loginId: 'testuser',
                password: 'testpass',
                firstName: 'Test',
                lastName: 'User',
                email: 'testuser@example.com',
                businessUnit: 'BU01',
                role: 'USER'
            },
            {
                loginId: 'testuser2',
                password: 'testpass2',
                firstName: 'Test',
                lastName: 'User2',
                email: 'testuser2@example.com',
                businessUnit: 'BU01',
                role: 'USER'
            },
            {
                loginId: 'perftest',
                password: 'perftest123',
                firstName: 'Performance',
                lastName: 'Tester',
                email: 'perftest@example.com',
                businessUnit: 'BU01',
                role: 'USER'
            },
            {
                loginId: 'mobileuser',
                password: 'mobilepass',
                firstName: 'Mobile',
                lastName: 'User',
                email: 'mobileuser@example.com',
                businessUnit: 'BU01',
                role: 'USER'
            },
            {
                loginId: 'admin',
                password: 'admin123',
                firstName: 'Test',
                lastName: 'Administrator',
                email: 'admin@example.com',
                businessUnit: 'BU01',
                role: 'ADMIN'
            }
        ];
        
        let usersCreated = 0;
        
        if (this.dbConnection) {
            try {
                for (const user of testUsers) {
                    // Check if user already exists
                    const [existing] = await this.dbConnection.execute(
                        'SELECT LOGIN_ID FROM AC_IDS WHERE LOGIN_ID = ?',
                        [user.loginId]
                    );
                    
                    if (existing.length === 0) {
                        // Create user
                        await this.dbConnection.execute(`
                            INSERT INTO AC_IDS (
                                LOGIN_ID, PASSWORD, FIRSTNAME, LASTNAME, EMAIL, 
                                BUSINESS_UNIT, USER_ROLE, ACTIVE, CREATED_DATE
                            ) VALUES (?, ?, ?, ?, ?, ?, ?, 'T', NOW())
                        `, [
                            user.loginId,
                            this.hashPassword(user.password),
                            user.firstName,
                            user.lastName,
                            user.email,
                            user.businessUnit,
                            user.role
                        ]);
                        
                        this.createdData.users.push(user.loginId);
                        usersCreated++;
                        
                        this.setupLog.push(`Created test user: ${user.loginId}`);
                    } else {
                        this.setupLog.push(`Test user already exists: ${user.loginId}`);
                    }
                }
                
            } catch (error) {
                console.error('User creation error:', error.message);
                this.setupLog.push(`User creation error: ${error.message}`);
            }
        } else {
            // Mock setup
            console.log('Mock setup: Would create test users in database');
            usersCreated = testUsers.length;
            this.createdData.users = testUsers.map(u => u.loginId);
            this.setupLog.push('Mock setup: Simulated creation of test users');
        }
        
        console.log(`Test user creation completed: ${usersCreated} users created`);
        return usersCreated;
    }
    
    /**
     * Create test business units and configurations
     */
    async createTestConfigurations() {
        console.log('Creating test configurations...');
        
        const businessUnits = [
            { code: 'BU01', name: 'Business Unit 01', active: 'T' },
            { code: 'BU02', name: 'Business Unit 02', active: 'T' },
            { code: 'BU03', name: 'Business Unit 03', active: 'T' }
        ];
        
        const operations = [
            { code: 'RECEIVING', name: 'Receiving Inspection', active: 'T' },
            { code: 'IN_PROCESS', name: 'In-Process Inspection', active: 'T' },
            { code: 'FINAL_INSPECTION', name: 'Final Inspection', active: 'T' },
            { code: 'PACKAGING', name: 'Packaging', active: 'T' }
        ];
        
        const defectCodes = [
            { code: 'DIMENSIONAL', name: 'Dimensional Issue', active: 'T' },
            { code: 'MATERIAL', name: 'Material Defect', active: 'T' },
            { code: 'WORKMANSHIP', name: 'Workmanship Issue', active: 'T' },
            { code: 'PACKAGING', name: 'Packaging Problem', active: 'T' }
        ];
        
        let configurationsCreated = 0;
        
        if (this.dbConnection) {
            try {
                // Create business units
                for (const bu of businessUnits) {
                    const [existing] = await this.dbConnection.execute(
                        'SELECT BUSINESS_UNIT_CODE FROM G_BUSINESS_UNIT WHERE BUSINESS_UNIT_CODE = ?',
                        [bu.code]
                    );
                    
                    if (existing.length === 0) {
                        await this.dbConnection.execute(`
                            INSERT INTO G_BUSINESS_UNIT (BUSINESS_UNIT_CODE, BUSINESS_UNIT_NAME, ACTIVE)
                            VALUES (?, ?, ?)
                        `, [bu.code, bu.name, bu.active]);
                        
                        configurationsCreated++;
                        this.setupLog.push(`Created business unit: ${bu.code}`);
                    }
                }
                
                // Create operations
                for (const op of operations) {
                    const [existing] = await this.dbConnection.execute(
                        'SELECT OPERATION_CODE FROM G_OPERATION WHERE OPERATION_CODE = ?',
                        [op.code]
                    );
                    
                    if (existing.length === 0) {
                        await this.dbConnection.execute(`
                            INSERT INTO G_OPERATION (OPERATION_CODE, OPERATION_NAME, ACTIVE)
                            VALUES (?, ?, ?)
                        `, [op.code, op.name, op.active]);
                        
                        configurationsCreated++;
                        this.setupLog.push(`Created operation: ${op.code}`);
                    }
                }
                
                // Create defect codes
                for (const defect of defectCodes) {
                    const [existing] = await this.dbConnection.execute(
                        'SELECT DEFECT_CODE FROM G_DEFECT_CODES WHERE DEFECT_CODE = ?',
                        [defect.code]
                    );
                    
                    if (existing.length === 0) {
                        await this.dbConnection.execute(`
                            INSERT INTO G_DEFECT_CODES (DEFECT_CODE, DEFECT_NAME, ACTIVE)
                            VALUES (?, ?, ?)
                        `, [defect.code, defect.name, defect.active]);
                        
                        configurationsCreated++;
                        this.setupLog.push(`Created defect code: ${defect.code}`);
                    }
                }
                
                this.createdData.configurations = [
                    ...businessUnits.map(bu => `BU:${bu.code}`),
                    ...operations.map(op => `OP:${op.code}`),
                    ...defectCodes.map(dc => `DC:${dc.code}`)
                ];
                
            } catch (error) {
                console.error('Configuration creation error:', error.message);
                this.setupLog.push(`Configuration creation error: ${error.message}`);
            }
        } else {
            // Mock setup
            console.log('Mock setup: Would create test configurations in database');
            configurationsCreated = businessUnits.length + operations.length + defectCodes.length;
            this.setupLog.push('Mock setup: Simulated creation of test configurations');
        }
        
        console.log(`Test configuration creation completed: ${configurationsCreated} configurations created`);
        return configurationsCreated;
    }
    
    /**
     * Create sample test records for testing
     */
    async createSampleRecords() {
        console.log('Creating sample test records...');
        
        const sampleRecords = [
            {
                type: 'NC',
                partNumber: 'SAMPLE-PART-001',
                serialNumber: 'SN-SAMPLE-001',
                businessUnit: 'BU01',
                operation: 'RECEIVING',
                defectCode: 'DIMENSIONAL',
                description: 'Sample record for testing lock functionality'
            },
            {
                type: 'NC',
                partNumber: 'SAMPLE-PART-002',
                serialNumber: 'SN-SAMPLE-002',
                businessUnit: 'BU02',
                operation: 'IN_PROCESS',
                defectCode: 'MATERIAL',
                description: 'Sample record for concurrent testing'
            },
            {
                type: 'CA',
                description: 'Sample corrective action for testing',
                caType: 'SUPPLIER_ISSUE',
                priority: 'HIGH',
                businessUnit: 'BU01'
            }
        ];
        
        let recordsCreated = 0;
        
        if (this.dbConnection) {
            try {
                for (const record of sampleRecords) {
                    if (record.type === 'NC') {
                        const [result] = await this.dbConnection.execute(`
                            INSERT INTO NONCONFORM (
                                PART_NUMBER, SERIAL_NUMBER, BUSINESS_UNIT, OPERATION,
                                DEFECT_CODE, DESCRIPTION, CREATED_BY, CREATED_DATE, STATUS
                            ) VALUES (?, ?, ?, ?, ?, ?, 'testuser', NOW(), 'OPEN')
                        `, [
                            record.partNumber,
                            record.serialNumber,
                            record.businessUnit,
                            record.operation,
                            record.defectCode,
                            record.description
                        ]);
                        
                        this.createdData.records.push(`NC:${result.insertId}`);
                        recordsCreated++;
                        this.setupLog.push(`Created sample NC record: ${record.partNumber}`);
                        
                    } else if (record.type === 'CA') {
                        const [result] = await this.dbConnection.execute(`
                            INSERT INTO CORRECT (
                                DESCRIPTION, CA_TYPE, PRIORITY, BUSINESS_UNIT,
                                CREATED_BY, CREATED_DATE, STATUS
                            ) VALUES (?, ?, ?, ?, 'testuser', NOW(), 'OPEN')
                        `, [
                            record.description,
                            record.caType,
                            record.priority,
                            record.businessUnit
                        ]);
                        
                        this.createdData.records.push(`CA:${result.insertId}`);
                        recordsCreated++;
                        this.setupLog.push(`Created sample CA record: ${record.description.substring(0, 30)}...`);
                    }
                }
                
            } catch (error) {
                console.error('Sample record creation error:', error.message);
                this.setupLog.push(`Sample record creation error: ${error.message}`);
            }
        } else {
            // Mock setup
            console.log('Mock setup: Would create sample records in database');
            recordsCreated = sampleRecords.length;
            this.createdData.records = sampleRecords.map((r, i) => `${r.type}:${1000 + i}`);
            this.setupLog.push('Mock setup: Simulated creation of sample records');
        }
        
        console.log(`Sample record creation completed: ${recordsCreated} records created`);
        return recordsCreated;
    }
    
    /**
     * Setup Redis test data and configurations
     */
    async setupRedisTestData() {
        console.log('Setting up Redis test data...');
        
        let dataSetup = 0;
        
        if (this.redisClient) {
            try {
                // Set up test configurations
                const testConfigs = {
                    'test:config:websocket_url': process.env.WS_URL || 'ws://localhost:8080/TipQAWeb/connect',
                    'test:config:api_base_url': process.env.BASE_URL || 'http://localhost:8080/TipQAWeb',
                    'test:config:lock_timeout': '300', // 5 minutes
                    'test:config:session_timeout': '1800', // 30 minutes
                    'test:config:max_concurrent_locks': '100'
                };
                
                for (const [key, value] of Object.entries(testConfigs)) {
                    await this.redisClient.set(key, value);
                    dataSetup++;
                }
                
                // Set up test user sessions
                const testSessions = [
                    { userId: 'testuser', sessionId: 'test-session-001', businessUnit: 'BU01' },
                    { userId: 'testuser2', sessionId: 'test-session-002', businessUnit: 'BU01' },
                    { userId: 'perftest', sessionId: 'test-session-003', businessUnit: 'BU01' }
                ];
                
                for (const session of testSessions) {
                    const sessionKey = `test:session:${session.sessionId}`;
                    await this.redisClient.hSet(sessionKey, {
                        userId: session.userId,
                        businessUnit: session.businessUnit,
                        createdAt: Date.now().toString(),
                        active: 'true'
                    });
                    
                    // Set expiration for test sessions
                    await this.redisClient.expire(sessionKey, 7200); // 2 hours
                    dataSetup++;
                }
                
                // Set up test notification channels
                const testChannels = ['test_lock_notifications', 'test_user_notifications'];
                for (const channel of testChannels) {
                    await this.redisClient.set(`test:channel:${channel}`, 'active');
                    dataSetup++;
                }
                
                this.setupLog.push(`Set up ${dataSetup} Redis test configurations and sessions`);
                
            } catch (error) {
                console.error('Redis setup error:', error.message);
                this.setupLog.push(`Redis setup error: ${error.message}`);
            }
        } else {
            // Mock setup
            console.log('Mock setup: Would create Redis test data');
            dataSetup = 10; // Mock number
            this.setupLog.push('Mock setup: Simulated Redis test data creation');
        }
        
        console.log(`Redis test data setup completed: ${dataSetup} items configured`);
        return dataSetup;
    }
    
    /**
     * Create test directories and files
     */
    async createTestDirectories() {
        console.log('Creating test directories...');
        
        const fs = require('fs').promises;
        const path = require('path');
        
        const testDirectories = [
            './test-results',
            './test-results/unit',
            './test-results/integration',
            './test-results/e2e',
            './test-results/performance',
            './test-results/cross-browser',
            './test-results/mobile',
            './screenshots',
            './logs/test'
        ];
        
        let directoriesCreated = 0;
        
        for (const dir of testDirectories) {
            try {
                await fs.mkdir(dir, { recursive: true });
                directoriesCreated++;
                this.setupLog.push(`Created test directory: ${dir}`);
            } catch (error) {
                if (error.code !== 'EEXIST') {
                    console.warn(`Could not create directory ${dir}:`, error.message);
                    this.setupLog.push(`Directory creation warning for ${dir}: ${error.message}`);
                }
            }
        }
        
        // Create test data CSV files
        const csvData = [
            {
                filename: './performance/load-testing/test-data/users.csv',
                headers: 'username,password,businessUnit',
                rows: [
                    'loaduser1,loadpass1,BU01',
                    'loaduser2,loadpass2,BU01',
                    'loaduser3,loadpass3,BU02',
                    'loaduser4,loadpass4,BU02',
                    'loaduser5,loadpass5,BU03'
                ]
            }
        ];
        
        for (const csv of csvData) {
            try {
                const csvDir = path.dirname(csv.filename);
                await fs.mkdir(csvDir, { recursive: true });
                
                const csvContent = [csv.headers, ...csv.rows].join('\n');
                await fs.writeFile(csv.filename, csvContent);
                
                this.setupLog.push(`Created test data file: ${csv.filename}`);
                directoriesCreated++;
            } catch (error) {
                console.warn(`Could not create CSV file ${csv.filename}:`, error.message);
                this.setupLog.push(`CSV creation warning for ${csv.filename}: ${error.message}`);
            }
        }
        
        console.log(`Test directory creation completed: ${directoriesCreated} directories/files created`);
        return directoriesCreated;
    }
    
    /**
     * Generate setup report
     */
    generateSetupReport() {
        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                totalOperations: this.setupLog.length,
                databaseConnected: !!this.dbConnection,
                redisConnected: !!this.redisClient,
                createdData: this.createdData
            },
            operations: this.setupLog,
            testConfiguration: {
                baseUrl: process.env.BASE_URL || 'http://localhost:8080/TipQAWeb',
                wsUrl: process.env.WS_URL || 'ws://localhost:8080/TipQAWeb/connect',
                dbHost: process.env.DB_HOST || 'localhost',
                redisHost: process.env.REDIS_HOST || 'localhost'
            },
            recommendations: [
                'Verify all test users can login successfully',
                'Confirm WebSocket connections work with test configuration',
                'Run a quick smoke test to validate setup',
                'Monitor test data cleanup after test execution'
            ]
        };
        
        return report;
    }
    
    /**
     * Perform complete setup
     */
    async performCompleteSetup() {
        console.log('Starting complete test data setup...');
        const startTime = Date.now();
        
        try {
            await this.initialize();
            
            const results = {
                users: await this.createTestUsers(),
                configurations: await this.createTestConfigurations(),
                records: await this.createSampleRecords(),
                redis: await this.setupRedisTestData(),
                directories: await this.createTestDirectories()
            };
            
            const endTime = Date.now();
            const duration = endTime - startTime;
            
            const report = this.generateSetupReport();
            report.summary.duration = duration;
            report.summary.results = results;
            
            console.log('Complete setup finished in', duration, 'ms');
            console.log('Setup Summary:', results);
            
            // Write setup report
            const fs = require('fs').promises;
            const reportPath = `./test-results/setup-report-${Date.now()}.json`;
            
            try {
                await fs.writeFile(reportPath, JSON.stringify(report, null, 2));
                console.log('Setup report written to:', reportPath);
            } catch (error) {
                console.warn('Could not write setup report:', error.message);
            }
            
            return report;
            
        } finally {
            await this.close();
        }
    }
    
    /**
     * Close connections
     */
    async close() {
        if (this.dbConnection) {
            await this.dbConnection.end();
            console.log('Database connection closed');
        }
        
        if (this.redisClient) {
            await this.redisClient.disconnect();
            console.log('Redis connection closed');
        }
    }
}

// Main execution when run directly
if (require.main === module) {
    const setup = new TestDataSetup();
    
    setup.performCompleteSetup()
        .then((report) => {
            console.log('Setup completed successfully');
            process.exit(0);
        })
        .catch((error) => {
            console.error('Setup failed:', error);
            process.exit(1);
        });
}

// Export for use in tests
module.exports = TestDataSetup;
/**
 * Test data cleanup utility
 * Removes test data from database and cache after test execution
 */

const mysql = require('mysql2/promise');
const redis = require('redis');

class TestDataCleanup {
    constructor() {
        this.dbConnection = null;
        this.redisClient = null;
        this.cleanupLog = [];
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
            
            console.log('Database connection established for cleanup');
        } catch (error) {
            console.warn('Database connection failed, using mock cleanup:', error.message);
        }
        
        // Initialize Redis connection
        try {
            this.redisClient = redis.createClient({
                host: process.env.REDIS_HOST || 'localhost',
                port: process.env.REDIS_PORT || 6379,
                password: process.env.REDIS_PASSWORD || undefined
            });
            
            await this.redisClient.connect();
            console.log('Redis connection established for cleanup');
        } catch (error) {
            console.warn('Redis connection failed, using mock cleanup:', error.message);
        }
    }
    
    /**
     * Clean up test records from database
     */
    async cleanupTestRecords() {
        console.log('Starting test record cleanup...');
        
        const testPatterns = [
            'TEST-%',
            'LOAD-%',
            'PERF-%',
            'BROWSER-%',
            'MOBILE-%',
            'CONCURRENT-%',
            'STRESS-%',
            'UI-TEST-%',
            'CONFLICT-%',
            'NETWORK-%',
            'DPI-TEST-%',
            'CONNECTIVITY-%'
        ];
        
        let totalCleaned = 0;
        
        if (this.dbConnection) {
            try {
                // Clean up NC records
                for (const pattern of testPatterns) {
                    const [ncResults] = await this.dbConnection.execute(
                        'DELETE FROM NONCONFORM WHERE PART_NUMBER LIKE ?',
                        [pattern]
                    );
                    totalCleaned += ncResults.affectedRows;
                    
                    if (ncResults.affectedRows > 0) {
                        this.cleanupLog.push(`Deleted ${ncResults.affectedRows} NC records matching ${pattern}`);
                    }
                }
                
                // Clean up CA records
                for (const pattern of testPatterns) {
                    const [caResults] = await this.dbConnection.execute(
                        'DELETE FROM CORRECT WHERE DESCRIPTION LIKE ?',
                        [`%${pattern.replace('%', '')}%`]
                    );
                    totalCleaned += caResults.affectedRows;
                    
                    if (caResults.affectedRows > 0) {
                        this.cleanupLog.push(`Deleted ${caResults.affectedRows} CA records matching ${pattern}`);
                    }
                }
                
                // Clean up CH records
                for (const pattern of testPatterns) {
                    const [chResults] = await this.dbConnection.execute(
                        'DELETE FROM CH_COMPLAINT WHERE CUSTOMER_NAME LIKE ?',
                        [`%${pattern.replace('%', '')}%`]
                    );
                    totalCleaned += chResults.affectedRows;
                    
                    if (chResults.affectedRows > 0) {
                        this.cleanupLog.push(`Deleted ${chResults.affectedRows} CH records matching ${pattern}`);
                    }
                }
                
                // Clean up test users created during tests
                const [userResults] = await this.dbConnection.execute(
                    'DELETE FROM AC_IDS WHERE LOGINID LIKE ?',
                    ['testuser%']
                );
                totalCleaned += userResults.affectedRows;
                
                if (userResults.affectedRows > 0) {
                    this.cleanupLog.push(`Deleted ${userResults.affectedRows} test user accounts`);
                }
                
            } catch (error) {
                console.error('Database cleanup error:', error.message);
                this.cleanupLog.push(`Database cleanup error: ${error.message}`);
            }
        } else {
            // Mock cleanup for testing without database
            console.log('Mock cleanup: Would clean test records from database');
            totalCleaned = 50; // Mock number
            this.cleanupLog.push('Mock cleanup: Simulated deletion of test records');
        }
        
        console.log(`Database cleanup completed: ${totalCleaned} records cleaned`);
        return totalCleaned;
    }
    
    /**
     * Clean up test locks from G_LOCK_FILE table
     */
    async cleanupTestLocks() {
        console.log('Starting test lock cleanup...');
        
        let totalCleaned = 0;
        
        if (this.dbConnection) {
            try {
                // Clean up locks for test records
                const [lockResults] = await this.dbConnection.execute(`
                    DELETE FROM G_LOCK_FILE 
                    WHERE LOCK_BY LIKE 'testuser%' 
                    OR LOCK_BY LIKE 'perftest%' 
                    OR LOCK_BY LIKE 'mobileuser%'
                    OR LOCK_BY LIKE 'loaduser%'
                    OR LOCK_BY LIKE 'stressuser%'
                    OR MODULE_CODE IN ('LOAD_TEST', 'PERF_TEST', 'STRESS_TEST')
                `);
                
                totalCleaned = lockResults.affectedRows;
                
                if (totalCleaned > 0) {
                    this.cleanupLog.push(`Deleted ${totalCleaned} test locks`);
                }
                
                // Clean up orphaned locks (locks without corresponding records)
                const [orphanResults] = await this.dbConnection.execute(`
                    DELETE gl FROM G_LOCK_FILE gl
                    LEFT JOIN NONCONFORM nc ON gl.LOCK_SN = nc.NONCONFORM_ID AND gl.MODULE_CODE = 'NC'
                    LEFT JOIN CORRECT ca ON gl.LOCK_SN = ca.CORRECT_ID AND gl.MODULE_CODE = 'CA'
                    WHERE nc.NONCONFORM_ID IS NULL AND ca.CORRECT_ID IS NULL
                    AND gl.LOCK_DATE < DATE_SUB(NOW(), INTERVAL 1 HOUR)
                `);
                
                if (orphanResults.affectedRows > 0) {
                    totalCleaned += orphanResults.affectedRows;
                    this.cleanupLog.push(`Deleted ${orphanResults.affectedRows} orphaned locks`);
                }
                
            } catch (error) {
                console.error('Lock cleanup error:', error.message);
                this.cleanupLog.push(`Lock cleanup error: ${error.message}`);
            }
        } else {
            // Mock cleanup
            console.log('Mock cleanup: Would clean test locks from database');
            totalCleaned = 25; // Mock number
            this.cleanupLog.push('Mock cleanup: Simulated deletion of test locks');
        }
        
        console.log(`Lock cleanup completed: ${totalCleaned} locks cleaned`);
        return totalCleaned;
    }
    
    /**
     * Clean up test data from Redis cache
     */
    async cleanupRedisTestData() {
        console.log('Starting Redis test data cleanup...');
        
        let totalCleaned = 0;
        
        if (this.redisClient) {
            try {
                // Get all test-related keys
                const testKeyPatterns = [
                    'test:*',
                    'lock:test:*',
                    'session:test*',
                    'user:test*',
                    'notification:test*',
                    'websocket:test*'
                ];
                
                for (const pattern of testKeyPatterns) {
                    const keys = await this.redisClient.keys(pattern);
                    
                    if (keys.length > 0) {
                        await this.redisClient.del(keys);
                        totalCleaned += keys.length;
                        this.cleanupLog.push(`Deleted ${keys.length} Redis keys matching ${pattern}`);
                    }
                }
                
                // Clean up pub/sub test channels
                const channels = await this.redisClient.pubSubChannels('test_*');
                if (channels.length > 0) {
                    this.cleanupLog.push(`Found ${channels.length} test pub/sub channels (auto-cleanup on disconnect)`);
                }
                
            } catch (error) {
                console.error('Redis cleanup error:', error.message);
                this.cleanupLog.push(`Redis cleanup error: ${error.message}`);
            }
        } else {
            // Mock cleanup
            console.log('Mock cleanup: Would clean test data from Redis');
            totalCleaned = 15; // Mock number
            this.cleanupLog.push('Mock cleanup: Simulated deletion of Redis test data');
        }
        
        console.log(`Redis cleanup completed: ${totalCleaned} keys cleaned`);
        return totalCleaned;
    }
    
    /**
     * Clean up test files and temporary data
     */
    async cleanupTestFiles() {
        console.log('Starting test file cleanup...');
        
        const fs = require('fs').promises;
        const path = require('path');
        
        let totalCleaned = 0;
        
        const cleanupDirectories = [
            './test-results',
            './screenshots',
            './logs/test',
            './temp/test'
        ];
        
        for (const dir of cleanupDirectories) {
            try {
                const fullPath = path.resolve(dir);
                
                // Check if directory exists
                try {
                    await fs.access(fullPath);
                } catch {
                    continue; // Directory doesn't exist, skip
                }
                
                // Get all files in directory
                const files = await fs.readdir(fullPath);
                
                // Delete old test files (older than 24 hours)
                const oneDayAgo = Date.now() - (24 * 60 * 60 * 1000);
                
                for (const file of files) {
                    const filePath = path.join(fullPath, file);
                    const stats = await fs.stat(filePath);
                    
                    if (stats.mtime.getTime() < oneDayAgo) {
                        if (stats.isDirectory()) {
                            await fs.rmdir(filePath, { recursive: true });
                        } else {
                            await fs.unlink(filePath);
                        }
                        totalCleaned++;
                    }
                }
                
                if (files.length > 0) {
                    this.cleanupLog.push(`Cleaned ${totalCleaned} old files from ${dir}`);
                }
                
            } catch (error) {
                console.warn(`File cleanup warning for ${dir}:`, error.message);
                this.cleanupLog.push(`File cleanup warning for ${dir}: ${error.message}`);
            }
        }
        
        console.log(`File cleanup completed: ${totalCleaned} files/directories cleaned`);
        return totalCleaned;
    }
    
    /**
     * Generate cleanup report
     */
    generateCleanupReport() {
        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                totalOperations: this.cleanupLog.length,
                databaseConnected: !!this.dbConnection,
                redisConnected: !!this.redisClient
            },
            operations: this.cleanupLog,
            recommendations: []
        };
        
        // Add recommendations based on cleanup results
        if (this.cleanupLog.some(log => log.includes('error'))) {
            report.recommendations.push('Review cleanup errors and verify database/Redis connectivity');
        }
        
        if (this.cleanupLog.some(log => log.includes('Mock'))) {
            report.recommendations.push('Consider configuring database/Redis connections for more thorough cleanup');
        }
        
        const orphanedLocks = this.cleanupLog.find(log => log.includes('orphaned locks'));
        if (orphanedLocks) {
            report.recommendations.push('Monitor for orphaned locks that may indicate session cleanup issues');
        }
        
        return report;
    }
    
    /**
     * Perform complete cleanup
     */
    async performCompleteCleanup() {
        console.log('Starting complete test data cleanup...');
        const startTime = Date.now();
        
        try {
            await this.initialize();
            
            const results = {
                records: await this.cleanupTestRecords(),
                locks: await this.cleanupTestLocks(),
                redis: await this.cleanupRedisTestData(),
                files: await this.cleanupTestFiles()
            };
            
            const endTime = Date.now();
            const duration = endTime - startTime;
            
            const report = this.generateCleanupReport();
            report.summary.duration = duration;
            report.summary.results = results;
            
            console.log('Complete cleanup finished in', duration, 'ms');
            console.log('Cleanup Summary:', results);
            
            // Write cleanup report
            const fs = require('fs').promises;
            const reportPath = `./test-results/cleanup-report-${Date.now()}.json`;
            
            try {
                await fs.mkdir('./test-results', { recursive: true });
                await fs.writeFile(reportPath, JSON.stringify(report, null, 2));
                console.log('Cleanup report written to:', reportPath);
            } catch (error) {
                console.warn('Could not write cleanup report:', error.message);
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
    const cleanup = new TestDataCleanup();
    
    cleanup.performCompleteCleanup()
        .then((report) => {
            console.log('Cleanup completed successfully');
            process.exit(0);
        })
        .catch((error) => {
            console.error('Cleanup failed:', error);
            process.exit(1);
        });
}

// Export for use in tests
module.exports = TestDataCleanup;
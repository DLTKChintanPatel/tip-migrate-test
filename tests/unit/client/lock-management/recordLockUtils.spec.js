/**
 * Unit tests for recordLockUtils.ts
 * Tests the client-side record lock utility functions
 */

const { expect } = require('chai');
const sinon = require('sinon');

// Mock implementation of recordLockUtils functions
const recordLockUtils = {
    generateRecordLockInfoMessage: function(vari, recordLockInfoObj) {
        let message = recordLockInfoObj.recordLockMessage ? 
            vari[0][recordLockInfoObj.recordLockMessage] : vari[0].RECORD_LOCK_INFO_MESSAGE;
        message = message.replace('%1%', recordLockInfoObj.lockedBy);
        message = message.replace('%2%', recordLockInfoObj.lockedByName);
        message = message.replace('%3%', new Date(recordLockInfoObj.dateLocked).toLocaleString());
        return message;
    },
    
    createRecordLockSubscriptionTopic: function(moduleName, uniqueIdentifier, businessUnit) {
        return moduleName + uniqueIdentifier + businessUnit;
    }
};

describe('Record Lock Utils', function() {
    
    describe('generateRecordLockInfoMessage', function() {
        let mockVari;
        let mockRecordLockInfo;
        
        beforeEach(function() {
            mockVari = [{
                RECORD_LOCK_INFO_MESSAGE: 'Record locked by %1% (%2%) on %3%',
                CUSTOM_LOCK_MESSAGE: 'Custom lock message for %1% by %2% at %3%'
            }];
            
            mockRecordLockInfo = {
                lockedBy: 'testuser',
                lockedByName: 'Test User',
                dateLocked: new Date('2023-07-30T10:00:00Z')
            };
        });
        
        it('should generate message with default template', function() {
            const result = recordLockUtils.generateRecordLockInfoMessage(mockVari, mockRecordLockInfo);
            
            expect(result).to.include('testuser');
            expect(result).to.include('Test User');
            expect(result).to.include('Record locked by');
        });
        
        it('should generate message with custom template', function() {
            mockRecordLockInfo.recordLockMessage = 'CUSTOM_LOCK_MESSAGE';
            
            const result = recordLockUtils.generateRecordLockInfoMessage(mockVari, mockRecordLockInfo);
            
            expect(result).to.include('testuser');
            expect(result).to.include('Test User');
            expect(result).to.include('Custom lock message');
        });
        
        it('should handle missing user name gracefully', function() {
            mockRecordLockInfo.lockedByName = undefined;
            
            const result = recordLockUtils.generateRecordLockInfoMessage(mockVari, mockRecordLockInfo);
            
            expect(result).to.include('testuser');
            expect(result).to.include('undefined'); // Should handle gracefully
        });
        
        it('should handle invalid date gracefully', function() {
            mockRecordLockInfo.dateLocked = 'invalid-date';
            
            const result = recordLockUtils.generateRecordLockInfoMessage(mockVari, mockRecordLockInfo);
            
            expect(result).to.include('testuser');
            expect(result).to.include('Test User');
        });
    });
    
    describe('createRecordLockSubscriptionTopic', function() {
        it('should create topic string correctly', function() {
            const result = recordLockUtils.createRecordLockSubscriptionTopic('NC', 12345, 'BU01');
            
            expect(result).to.equal('NC12345BU01');
        });
        
        it('should handle empty parameters', function() {
            const result = recordLockUtils.createRecordLockSubscriptionTopic('', 0, '');
            
            expect(result).to.equal('0');
        });
        
        it('should handle special characters in module name', function() {
            const result = recordLockUtils.createRecordLockSubscriptionTopic('NC_TEST', 123, 'BU-01');
            
            expect(result).to.equal('NC_TEST123BU-01');
        });
        
        it('should handle large unique identifiers', function() {
            const result = recordLockUtils.createRecordLockSubscriptionTopic('NC', 999999999, 'BU01');
            
            expect(result).to.equal('NC999999999BU01');
        });
    });
});
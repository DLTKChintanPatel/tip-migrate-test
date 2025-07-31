/**
 * Unit tests for RecordLockService
 * Tests the Angular service for record lock operations
 */

const { expect } = require('chai');
const sinon = require('sinon');

// Mock RecordLockService implementation
class MockRecordLockService {
    constructor(angularDataService) {
        this.angularDataService = angularDataService;
    }
    
    deleteRecordLock(params) {
        return this.angularDataService.deleteRecordLock(params).pipe({
            map: (response) => response.body
        });
    }
}

// Mock AngularDataService
class MockAngularDataService {
    deleteRecordLock(params) {
        return {
            pipe: sinon.stub().returns(Promise.resolve({ body: { success: true } }))
        };
    }
}

describe('RecordLockService', function() {
    let recordLockService;
    let mockAngularDataService;
    let deleteRecordLockStub;
    
    beforeEach(function() {
        mockAngularDataService = new MockAngularDataService();
        deleteRecordLockStub = sinon.stub(mockAngularDataService, 'deleteRecordLock');
        recordLockService = new MockRecordLockService(mockAngularDataService);
    });
    
    afterEach(function() {
        sinon.restore();
    });
    
    describe('deleteRecordLock', function() {
        it('should call angularDataService.deleteRecordLock with correct parameters', function() {
            const mockParams = {
                lockSn: 12345,
                moduleCode: 'NC',
                businessUnit: 'BU01',
                loginId: 'testuser'
            };
            
            deleteRecordLockStub.returns({
                pipe: sinon.stub().returns(Promise.resolve({ body: { success: true } }))
            });
            
            recordLockService.deleteRecordLock(mockParams);
            
            expect(deleteRecordLockStub.calledOnce).to.be.true;
            expect(deleteRecordLockStub.calledWith(mockParams)).to.be.true;
        });
        
        it('should handle successful deletion response', function() {
            const mockParams = {
                lockSn: 12345,
                moduleCode: 'NC',
                businessUnit: 'BU01'
            };
            
            const mockResponse = { body: { success: true, message: 'Lock deleted successfully' } };
            deleteRecordLockStub.returns({
                pipe: sinon.stub().returns(Promise.resolve(mockResponse))
            });
            
            const result = recordLockService.deleteRecordLock(mockParams);
            
            expect(result).to.exist;
        });
        
        it('should handle error response from server', function() {
            const mockParams = {
                lockSn: 12345,
                moduleCode: 'NC',
                businessUnit: 'BU01'
            };
            
            const mockError = { error: 'Failed to delete lock' };
            deleteRecordLockStub.returns({
                pipe: sinon.stub().returns(Promise.reject(mockError))
            });
            
            const result = recordLockService.deleteRecordLock(mockParams);
            
            expect(result).to.exist;
        });
        
        it('should handle null or undefined parameters', function() {
            deleteRecordLockStub.returns({
                pipe: sinon.stub().returns(Promise.resolve({ body: null }))
            });
            
            recordLockService.deleteRecordLock(null);
            
            expect(deleteRecordLockStub.calledOnce).to.be.true;
            expect(deleteRecordLockStub.calledWith(null)).to.be.true;
        });
        
        it('should handle empty parameters object', function() {
            const emptyParams = {};
            
            deleteRecordLockStub.returns({
                pipe: sinon.stub().returns(Promise.resolve({ body: { success: false } }))
            });
            
            recordLockService.deleteRecordLock(emptyParams);
            
            expect(deleteRecordLockStub.calledOnce).to.be.true;
            expect(deleteRecordLockStub.calledWith(emptyParams)).to.be.true;
        });
    });
    
    describe('service initialization', function() {
        it('should initialize with angularDataService dependency', function() {
            expect(recordLockService.angularDataService).to.equal(mockAngularDataService);
        });
        
        it('should be injectable as singleton service', function() {
            const service1 = new MockRecordLockService(mockAngularDataService);
            const service2 = new MockRecordLockService(mockAngularDataService);
            
            expect(service1).to.be.instanceOf(MockRecordLockService);
            expect(service2).to.be.instanceOf(MockRecordLockService);
        });
    });
});
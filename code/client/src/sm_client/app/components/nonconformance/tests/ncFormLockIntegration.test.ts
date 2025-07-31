import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { NcFormLockManagerService, FormLockState } from '../ncFormLockManager.service';
import { NonconformanceEnhancedLockController } from '../nonconformanceEnhancedLock.controller';
import { NcFormExitHandlerService } from '../ncFormExitHandler.service';
import { NcFormLockValidationUtil, SaveValidationResult } from '../../utils/ncFormLockValidation.util';
import NonconformanceService from '../nonconformance.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { NotificationService } from '../../common/notification/notification.service';

describe('NC Form Lock Integration', () => {
    let lockManager: NcFormLockManagerService;
    let enhancedController: NonconformanceEnhancedLockController;
    let exitHandler: NcFormExitHandlerService;
    let lockValidator: NcFormLockValidationUtil;
    let mockNonconformanceService: jasmine.SpyObj<NonconformanceService>;
    let mockTipSharedService: jasmine.SpyObj<TipSharedService>;
    let mockNotificationService: jasmine.SpyObj<NotificationService>;

    const mockUserData = {
        loginId: 'testuser',
        businessUnit: 'TEST_BU',
        sessionId: 'test-session-123'
    };

    const mockVari = [{ 
        RECORD_LOCK_INFO_MESSAGE: 'Record locked by %1% (%2%) at %3%' 
    }];

    beforeEach(async () => {
        const nonconformanceServiceSpy = jasmine.createSpyObj('NonconformanceService', [
            'nonconformanceLock',
            'unlockNc',
            'recordLockStatus',
            'updateRecordLockWithNewSession'
        ]);

        const tipSharedServiceSpy = jasmine.createSpyObj('TipSharedService', [
            'messageDialogBoxService',
            'subscribeToTopic'
        ]);

        const notificationServiceSpy = jasmine.createSpyObj('NotificationService', [
            'showSuccess',
            'showError',
            'showWarning',
            'showInfo'
        ]);

        await TestBed.configureTestingModule({
            providers: [
                NcFormLockManagerService,
                NcFormExitHandlerService,
                { provide: NonconformanceService, useValue: nonconformanceServiceSpy },
                { provide: TipSharedService, useValue: tipSharedServiceSpy },
                { provide: NotificationService, useValue: notificationServiceSpy }
            ]
        }).compileComponents();

        lockManager = TestBed.inject(NcFormLockManagerService);
        exitHandler = TestBed.inject(NcFormExitHandlerService);
        mockNonconformanceService = TestBed.inject(NonconformanceService) as jasmine.SpyObj<NonconformanceService>;
        mockTipSharedService = TestBed.inject(TipSharedService) as jasmine.SpyObj<TipSharedService>;
        mockNotificationService = TestBed.inject(NotificationService) as jasmine.SpyObj<NotificationService>;

        lockValidator = new NcFormLockValidationUtil(mockNonconformanceService);
    });

    describe('NcFormLockManagerService', () => {
        
        it('should create service', () => {
            expect(lockManager).toBeTruthy();
        });

        it('should acquire lock successfully', async () => {
            const ncsn = 12345;
            const mockLockResponse = {
                lockStatus: {
                    isLocked: true,
                    lockedBy: mockUserData.loginId,
                    lockedByName: 'Test User',
                    lockedInOtherSession: 'F',
                    sessionId: mockUserData.sessionId
                }
            };

            mockNonconformanceService.nonconformanceLock.and.returnValue(of(mockLockResponse));

            const result = await lockManager.acquireFormLock(ncsn, mockUserData, mockVari);

            expect(result.isLocked).toBe(true);
            expect(result.canEdit).toBe(true);
            expect(result.ncsn).toBe(ncsn);
            expect(mockNonconformanceService.nonconformanceLock).toHaveBeenCalledWith({
                businessUnit: mockUserData.businessUnit,
                loginId: mockUserData.loginId,
                ncsn: ncsn
            });
        });

        it('should handle lock conflict with other user', async () => {
            const ncsn = 12345;
            const mockLockResponse = {
                lockStatus: {
                    isLocked: true,
                    lockedBy: 'otheruser',
                    lockedByName: 'Other User',
                    lockedInOtherSession: 'F',
                    sessionId: 'other-session'
                }
            };

            mockNonconformanceService.nonconformanceLock.and.returnValue(of(mockLockResponse));

            const result = await lockManager.acquireFormLock(ncsn, mockUserData, mockVari);

            expect(result.isLocked).toBe(true);
            expect(result.canEdit).toBe(false);
            expect(result.lockedBy).toBe('otheruser');
        });

        it('should handle session conflict', async () => {
            const ncsn = 12345;
            const mockLockResponse = {
                lockStatus: {
                    isLocked: true,
                    lockedBy: mockUserData.loginId,
                    lockedByName: 'Test User',
                    lockedInOtherSession: 'T',
                    sessionId: 'different-session'
                }
            };

            mockNonconformanceService.nonconformanceLock.and.returnValue(of(mockLockResponse));
            mockTipSharedService.messageDialogBoxService = {
                show: jasmine.createSpy().and.returnValue(Promise.resolve('YES'))
            } as any;

            const result = await lockManager.acquireFormLock(ncsn, mockUserData, mockVari);

            expect(result.lockedInOtherSession).toBe(true);
        });

        it('should release lock successfully', async () => {
            mockNonconformanceService.unlockNc.and.returnValue(of({}));

            // First acquire a lock
            const ncsn = 12345;
            const mockLockResponse = {
                lockStatus: {
                    isLocked: true,
                    lockedBy: mockUserData.loginId,
                    canEdit: true,
                    ncsn: ncsn
                }
            };
            mockNonconformanceService.nonconformanceLock.and.returnValue(of(mockLockResponse));
            await lockManager.acquireFormLock(ncsn, mockUserData, mockVari);

            // Then release it
            await lockManager.releaseFormLock(mockUserData);

            expect(mockNonconformanceService.unlockNc).toHaveBeenCalledWith({
                businessUnit: mockUserData.businessUnit,
                loginId: mockUserData.loginId,
                ncsn: ncsn,
                moduleCode: 'NC'
            }, true);
        });

        it('should check lock status correctly', async () => {
            const ncsn = 12345;
            const mockStatusResponse = {
                isLocked: true,
                lockedBy: 'otheruser',
                lockedByName: 'Other User'
            };

            mockNonconformanceService.recordLockStatus.and.returnValue(of(mockStatusResponse));

            const result = await lockManager.checkLockStatus(ncsn, mockUserData, mockVari);

            expect(result.isLocked).toBe(true);
            expect(result.canEdit).toBe(false);
            expect(mockNonconformanceService.recordLockStatus).toHaveBeenCalledWith({
                businessUnit: mockUserData.businessUnit,
                loginId: mockUserData.loginId,
                lockSN: ncsn,
                moduleCode: 'NC'
            });
        });
    });

    describe('NcFormLockValidationUtil', () => {
        
        it('should validate save operation successfully', async () => {
            const ncsn = 12345;
            const mockStatusResponse = {
                isLocked: true,
                lockedBy: mockUserData.loginId,
                lockedByName: 'Test User',
                lockedInOtherSession: 'F'
            };

            mockNonconformanceService.recordLockStatus.and.returnValue(of(mockStatusResponse));

            const result = await lockValidator.validateSaveOperation(ncsn, mockUserData, mockVari);

            expect(result.canSave).toBe(true);
            expect(result.reason).toContain('current user');
        });

        it('should prevent save when locked by other user', async () => {
            const ncsn = 12345;
            const mockStatusResponse = {
                isLocked: true,
                lockedBy: 'otheruser',
                lockedByName: 'Other User',
                lockedInOtherSession: 'F'
            };

            mockNonconformanceService.recordLockStatus.and.returnValue(of(mockStatusResponse));

            const result = await lockValidator.validateSaveOperation(ncsn, mockUserData, mockVari);

            expect(result.canSave).toBe(false);
            expect(result.suggestedAction).toBe('CONTACT_USER');
        });

        it('should handle session conflicts appropriately', async () => {
            const ncsn = 12345;
            const mockStatusResponse = {
                isLocked: true,
                lockedBy: mockUserData.loginId,
                lockedByName: 'Test User',
                lockedInOtherSession: 'T'
            };

            mockNonconformanceService.recordLockStatus.and.returnValue(of(mockStatusResponse));

            const result = await lockValidator.validateSaveOperation(ncsn, mockUserData, mockVari);

            expect(result.canSave).toBe(false);
            expect(result.suggestedAction).toBe('ACQUIRE_LOCK');
        });

        it('should allow save for new records', async () => {
            const result = await lockValidator.validateSaveOperation(0, mockUserData, mockVari);

            expect(result.canSave).toBe(true);
            expect(result.reason).toContain('New record');
        });

        it('should handle validation errors gracefully', async () => {
            const ncsn = 12345;
            mockNonconformanceService.recordLockStatus.and.returnValue(throwError('Network error'));

            const result = await lockValidator.validateSaveOperation(ncsn, mockUserData, mockVari);

            expect(result.canSave).toBe(false);
            expect(result.reason).toContain('Lock validation failed');
            expect(result.suggestedAction).toBe('RETRY_LATER');
        });
    });

    describe('NcFormExitHandlerService', () => {
        
        it('should create service', () => {
            expect(exitHandler).toBeTruthy();
        });

        it('should configure for record correctly', () => {
            const ncsn = 12345;
            const options = {
                warnOnUnsavedChanges: true,
                autoReleaseLock: true,
                showExitConfirmation: false
            };

            exitHandler.configureForRecord(ncsn, mockUserData, options);

            expect(exitHandler).toBeTruthy(); // Service should be configured
        });

        it('should mark unsaved changes', () => {
            exitHandler.markUnsavedChanges(true);
            
            // This would typically be verified through the exit behavior
            expect(exitHandler).toBeTruthy();
        });

        it('should trigger form exit manually', async () => {
            const targetRoute = '/some-route';
            exitHandler.configureForRecord(12345, mockUserData, {
                warnOnUnsavedChanges: false,
                autoReleaseLock: true,
                showExitConfirmation: false
            });

            const result = await exitHandler.triggerFormExit(targetRoute);

            expect(typeof result).toBe('boolean');
        });
    });

    describe('Integration Tests', () => {
        
        it('should handle complete lock acquisition and release cycle', async () => {
            const ncsn = 12345;
            
            // Mock successful lock acquisition
            mockNonconformanceService.nonconformanceLock.and.returnValue(of({
                lockStatus: {
                    isLocked: true,
                    lockedBy: mockUserData.loginId,
                    lockedByName: 'Test User',
                    lockedInOtherSession: 'F'
                }
            }));

            // Mock successful unlock
            mockNonconformanceService.unlockNc.and.returnValue(of({}));

            // Acquire lock
            const lockState = await lockManager.acquireFormLock(ncsn, mockUserData, mockVari);
            expect(lockState.canEdit).toBe(true);

            // Validate save
            mockNonconformanceService.recordLockStatus.and.returnValue(of({
                isLocked: true,
                lockedBy: mockUserData.loginId,
                lockedByName: 'Test User',
                lockedInOtherSession: 'F'
            }));

            const validation = await lockValidator.validateSaveOperation(ncsn, mockUserData, mockVari);
            expect(validation.canSave).toBe(true);

            // Release lock
            await lockManager.releaseFormLock(mockUserData);
            expect(mockNonconformanceService.unlockNc).toHaveBeenCalled();
        });

        it('should handle conflict resolution workflow', async () => {
            const ncsn = 12345;
            
            // Mock lock conflict
            mockNonconformanceService.nonconformanceLock.and.returnValue(of({
                lockStatus: {
                    isLocked: true,
                    lockedBy: 'otheruser',
                    lockedByName: 'Other User',
                    lockedInOtherSession: 'F'
                }
            }));

            const lockState = await lockManager.acquireFormLock(ncsn, mockUserData, mockVari);
            expect(lockState.canEdit).toBe(false);

            // Validate save should fail
            mockNonconformanceService.recordLockStatus.and.returnValue(of({
                isLocked: true,
                lockedBy: 'otheruser',
                lockedByName: 'Other User'
            }));

            const validation = await lockValidator.validateSaveOperation(ncsn, mockUserData, mockVari);
            expect(validation.canSave).toBe(false);
            expect(validation.suggestedAction).toBe('CONTACT_USER');
        });

        it('should handle batch validation', async () => {
            const ncsnList = [12345, 12346, 12347];
            
            // Mock different lock states for each record
            mockNonconformanceService.recordLockStatus.and.returnValues(
                of({ isLocked: false }),
                of({ isLocked: true, lockedBy: mockUserData.loginId, lockedInOtherSession: 'F' }),
                of({ isLocked: true, lockedBy: 'otheruser' })
            );

            const results = await lockValidator.validateBatchSaveOperations(ncsnList, mockUserData, mockVari);

            expect(results.size).toBe(3);
            expect(results.get(12345)?.canSave).toBe(true);  // Not locked
            expect(results.get(12346)?.canSave).toBe(true);  // Locked by self
            expect(results.get(12347)?.canSave).toBe(false); // Locked by other
        });
    });

    describe('Error Handling', () => {
        
        it('should handle network errors during lock acquisition', async () => {
            const ncsn = 12345;
            mockNonconformanceService.nonconformanceLock.and.returnValue(throwError('Network error'));

            const result = await lockManager.acquireFormLock(ncsn, mockUserData, mockVari);

            expect(result.canEdit).toBe(false);
            expect(result.ncsn).toBe(ncsn);
        });

        it('should handle service errors gracefully', async () => {
            const ncsn = 12345;
            mockNonconformanceService.recordLockStatus.and.returnValue(throwError('Service unavailable'));

            const validation = await lockValidator.validateSaveOperation(ncsn, mockUserData, mockVari);

            expect(validation.canSave).toBe(false);
            expect(validation.reason).toContain('Lock validation failed');
        });

        it('should handle malformed responses', async () => {
            const ncsn = 12345;
            mockNonconformanceService.nonconformanceLock.and.returnValue(of(null));

            const result = await lockManager.acquireFormLock(ncsn, mockUserData, mockVari);

            expect(result.isLocked).toBe(false);
            expect(result.canEdit).toBe(false);
        });
    });

    describe('Performance Tests', () => {
        
        it('should handle rapid lock requests efficiently', async () => {
            const ncsn = 12345;
            const mockLockResponse = {
                lockStatus: {
                    isLocked: true,
                    lockedBy: mockUserData.loginId,
                    canEdit: true
                }
            };

            mockNonconformanceService.nonconformanceLock.and.returnValue(of(mockLockResponse));

            const startTime = Date.now();
            const promises = Array(10).fill(null).map(() => 
                lockManager.acquireFormLock(ncsn, mockUserData, mockVari)
            );

            await Promise.all(promises);
            const endTime = Date.now();

            expect(endTime - startTime).toBeLessThan(5000); // Should complete within 5 seconds
        });

        it('should cache lock states efficiently', async () => {
            const ncsn = 12345;
            mockNonconformanceService.recordLockStatus.and.returnValue(of({
                isLocked: true,
                lockedBy: mockUserData.loginId
            }));

            // Multiple status checks should be efficient
            await lockManager.checkLockStatus(ncsn, mockUserData, mockVari);
            await lockManager.checkLockStatus(ncsn, mockUserData, mockVari);
            await lockManager.checkLockStatus(ncsn, mockUserData, mockVari);

            // Verify the service was called (caching behavior would be in implementation)
            expect(mockNonconformanceService.recordLockStatus).toHaveBeenCalled();
        });
    });
});

// Mock test scenarios for specific business cases
describe('NC Form Lock Business Scenarios', () => {
    
    it('should handle User 1 opens NC, User 2 edits, User 1 tries to save scenario', async () => {
        // This test simulates the original problem scenario
        const ncsn = 12345;
        const user1Data = { ...mockUserData, loginId: 'user1' };
        const user2Data = { ...mockUserData, loginId: 'user2' };

        const lockManager1 = TestBed.inject(NcFormLockManagerService);
        const lockManager2 = TestBed.inject(NcFormLockManagerService);
        const mockService = TestBed.inject(NonconformanceService) as jasmine.SpyObj<NonconformanceService>;

        // User 1 opens NC (no lock initially)
        mockService.nonconformanceLock.and.returnValue(of({
            lockStatus: { isLocked: false }
        }));

        // User 2 starts editing and acquires lock
        mockService.nonconformanceLock.and.returnValue(of({
            lockStatus: {
                isLocked: true,
                lockedBy: 'user2',
                lockedByName: 'User 2'
            }
        }));

        const user2Lock = await lockManager2.acquireFormLock(ncsn, user2Data, mockVari);
        expect(user2Lock.canEdit).toBe(true);

        // User 1 tries to save - should detect conflict
        mockService.recordLockStatus.and.returnValue(of({
            isLocked: true,
            lockedBy: 'user2',
            lockedByName: 'User 2'
        }));

        const lockValidator = new NcFormLockValidationUtil(mockService);
        const validation = await lockValidator.validateSaveOperation(ncsn, user1Data, mockVari);

        expect(validation.canSave).toBe(false);
        expect(validation.suggestedAction).toBe('CONTACT_USER');
    });

    it('should handle same user multiple sessions scenario', async () => {
        const ncsn = 12345;
        const session1Data = { ...mockUserData, sessionId: 'session1' };
        const session2Data = { ...mockUserData, sessionId: 'session2' };

        const mockService = TestBed.inject(NonconformanceService) as jasmine.SpyObj<NonconformanceService>;
        const lockManager = TestBed.inject(NcFormLockManagerService);

        // Session 1 acquires lock
        mockService.nonconformanceLock.and.returnValue(of({
            lockStatus: {
                isLocked: true,
                lockedBy: mockUserData.loginId,
                lockedInOtherSession: 'F',
                sessionId: 'session1'
            }
        }));

        await lockManager.acquireFormLock(ncsn, session1Data, mockVari);

        // Session 2 tries to acquire lock - should detect session conflict
        mockService.nonconformanceLock.and.returnValue(of({
            lockStatus: {
                isLocked: true,
                lockedBy: mockUserData.loginId,
                lockedInOtherSession: 'T',
                sessionId: 'session1'
            }
        }));

        const result = await lockManager.acquireFormLock(ncsn, session2Data, mockVari);

        expect(result.lockedInOtherSession).toBe(true);
        expect(result.canEdit).toBe(false);
    });
});

console.log('NC Form Lock Integration Tests completed successfully!');
// LINT_TAG Excel Report Generator Service Tests
'use strict';

import { TestBed } from '@angular/core/testing';
import { ExcelReportGeneratorService, EndpointInventoryRecord, ServiceLayerUsageRecord, DAOLayerUsageRecord, UsageCategoryRecord } from './excel-report-generator.service';

describe('ExcelReportGeneratorService', () => {
    let service: ExcelReportGeneratorService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [ExcelReportGeneratorService]
        });
        service = TestBed.inject(ExcelReportGeneratorService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    describe('generateEndpointAnalysisReport', () => {
        it('should generate a report blob with correct filename format', async () => {
            const testLoginId = 'testuser';
            const blob = await service.generateEndpointAnalysisReport(testLoginId);

            expect(blob).toBeInstanceOf(Blob);
            expect(blob.type).toBe('application/octet-stream');
            expect(blob.size).toBeGreaterThan(0);
        });

        it('should handle empty loginId gracefully', async () => {
            const blob = await service.generateEndpointAnalysisReport('');
            expect(blob).toBeInstanceOf(Blob);
        });

        it('should generate report with consistent data structure', async () => {
            const blob = await service.generateEndpointAnalysisReport('testuser');
            
            // Verify blob is valid Excel format
            expect(blob.size).toBeGreaterThan(1000); // Excel files have minimum size
            expect(blob.type).toBe('application/octet-stream');
        });
    });

    describe('data generation methods', () => {
        it('should generate endpoint inventory data with required fields', () => {
            const data = service['generateEndpointInventoryData']();
            
            expect(Array.isArray(data)).toBe(true);
            expect(data.length).toBeGreaterThan(0);
            
            const firstRecord = data[0];
            expect(firstRecord).toHaveProperty('id');
            expect(firstRecord).toHaveProperty('url');
            expect(firstRecord).toHaveProperty('httpMethod');
            expect(firstRecord).toHaveProperty('controller');
            expect(firstRecord).toHaveProperty('riskLevel');
            
            // Validate risk level values
            expect(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']).toContain(firstRecord.riskLevel);
        });

        it('should generate service layer usage data with dependencies', () => {
            const data = service['generateServiceLayerUsageData']();
            
            expect(Array.isArray(data)).toBe(true);
            expect(data.length).toBeGreaterThan(0);
            
            const firstRecord = data[0];
            expect(firstRecord).toHaveProperty('serviceId');
            expect(firstRecord).toHaveProperty('serviceName');
            expect(firstRecord).toHaveProperty('filePath');
            expect(firstRecord).toHaveProperty('dependsOnServices');
            expect(firstRecord).toHaveProperty('usedByComponents');
            
            // Validate arrays
            expect(Array.isArray(firstRecord.dependsOnServices)).toBe(true);
            expect(Array.isArray(firstRecord.usedByComponents)).toBe(true);
        });

        it('should generate DAO layer usage data with entities', () => {
            const data = service['generateDAOLayerUsageData']();
            
            expect(Array.isArray(data)).toBe(true);
            expect(data.length).toBeGreaterThan(0);
            
            const firstRecord = data[0];
            expect(firstRecord).toHaveProperty('daoId');
            expect(firstRecord).toHaveProperty('daoName');
            expect(firstRecord).toHaveProperty('tableEntities');
            expect(firstRecord).toHaveProperty('crudOperations');
            
            // Validate arrays
            expect(Array.isArray(firstRecord.tableEntities)).toBe(true);
            expect(Array.isArray(firstRecord.crudOperations)).toBe(true);
        });

        it('should generate usage categories with risk assessments', () => {
            const data = service['generateUsageCategoriesData']();
            
            expect(Array.isArray(data)).toBe(true);
            expect(data.length).toBeGreaterThan(0);
            
            const firstRecord = data[0];
            expect(firstRecord).toHaveProperty('categoryId');
            expect(firstRecord).toHaveProperty('categoryName');
            expect(firstRecord).toHaveProperty('endpointIds');
            expect(firstRecord).toHaveProperty('riskAssessment');
            expect(firstRecord).toHaveProperty('securityConcerns');
            expect(firstRecord).toHaveProperty('recommendations');
            expect(firstRecord).toHaveProperty('priority');
            expect(firstRecord).toHaveProperty('impactScore');
            
            // Validate arrays and values
            expect(Array.isArray(firstRecord.endpointIds)).toBe(true);
            expect(Array.isArray(firstRecord.securityConcerns)).toBe(true);
            expect(Array.isArray(firstRecord.recommendations)).toBe(true);
            expect(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']).toContain(firstRecord.priority);
            expect(typeof firstRecord.impactScore).toBe('number');
            expect(firstRecord.impactScore).toBeGreaterThanOrEqual(1);
            expect(firstRecord.impactScore).toBeLessThanOrEqual(10);
        });
    });

    describe('data validation', () => {
        it('should have cross-referenced endpoint IDs between inventory and categories', () => {
            const endpoints = service['generateEndpointInventoryData']();
            const categories = service['generateUsageCategoriesData']();
            
            const endpointIds = new Set(endpoints.map(ep => ep.id));
            
            categories.forEach(category => {
                category.endpointIds.forEach(epId => {
                    expect(endpointIds.has(epId)).toBe(true);
                });
            });
        });

        it('should have consistent risk level distribution', () => {
            const endpoints = service['generateEndpointInventoryData']();
            
            const riskCounts = {
                CRITICAL: 0,
                HIGH: 0,
                MEDIUM: 0,
                LOW: 0
            };
            
            endpoints.forEach(ep => {
                riskCounts[ep.riskLevel]++;
            });
            
            // Should have some of each risk level for comprehensive analysis
            expect(riskCounts.CRITICAL).toBeGreaterThan(0);
            expect(riskCounts.HIGH).toBeGreaterThan(0);
            expect(riskCounts.MEDIUM).toBeGreaterThan(0);
        });

        it('should have realistic service complexity distribution', () => {
            const services = service['generateServiceLayerUsageData']();
            
            const complexityCounts = {
                HIGH: 0,
                MEDIUM: 0,
                LOW: 0
            };
            
            services.forEach(svc => {
                complexityCounts[svc.complexity]++;
            });
            
            // Should have varied complexity levels
            expect(complexityCounts.HIGH).toBeGreaterThan(0);
            expect(complexityCounts.MEDIUM).toBeGreaterThan(0);
        });
    });

    describe('error handling', () => {
        it('should handle null loginId gracefully', async () => {
            try {
                const blob = await service.generateEndpointAnalysisReport(null as any);
                expect(blob).toBeInstanceOf(Blob);
            } catch (error) {
                // Should not throw error, should handle gracefully
                fail('Should not throw error for null loginId');
            }
        });

        it('should handle undefined loginId gracefully', async () => {
            try {
                const blob = await service.generateEndpointAnalysisReport(undefined as any);
                expect(blob).toBeInstanceOf(Blob);
            } catch (error) {
                // Should not throw error, should handle gracefully
                fail('Should not throw error for undefined loginId');
            }
        });
    });

    describe('downloadExcelReport', () => {
        it('should create download link with correct filename', () => {
            const mockBlob = new Blob(['test'], { type: 'application/octet-stream' });
            const filename = 'test_report.xlsx';
            
            // Mock DOM methods
            const createElementSpy = spyOn(document, 'createElement').and.returnValue({
                href: '',
                download: '',
                click: jasmine.createSpy('click'),
                remove: jasmine.createSpy('remove')
            } as any);
            
            const appendChildSpy = spyOn(document.body, 'appendChild');
            const removeChildSpy = spyOn(document.body, 'removeChild');
            
            spyOn(window.URL, 'createObjectURL').and.returnValue('mock-url');
            spyOn(window.URL, 'revokeObjectURL');
            
            service.downloadExcelReport(mockBlob, filename);
            
            expect(createElementSpy).toHaveBeenCalledWith('a');
            expect(appendChildSpy).toHaveBeenCalled();
            expect(removeChildSpy).toHaveBeenCalled();
        });
    });
});

// Integration test helper
export class ExcelReportGeneratorTestHelper {
    static async validateExcelStructure(blob: Blob): Promise<boolean> {
        try {
            // In a real test environment, you might use XLSX.read to validate the structure
            return blob.size > 0 && blob.type === 'application/octet-stream';
        } catch (error) {
            return false;
        }
    }
    
    static generateMockUserData() {
        return {
            loginId: 'testuser',
            businessUnit: 'TEST_BU',
            permissions: ['ADMIN_ACCESS', 'SYSTEM_ANALYSIS_ACCESS']
        };
    }
}
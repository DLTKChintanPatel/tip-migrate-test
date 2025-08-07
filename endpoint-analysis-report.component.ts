// LINT_TAG Endpoint Analysis Report Component
'use strict';

import { Component, OnInit, OnDestroy } from '@angular/core';
import { ExcelReportGeneratorService } from './excel-report-generator.service';
import { UserService } from '../app/common/user/user.service';
import { NotificationService } from '../app/common/notification/notification.service';

@Component({
    selector: 'tip-endpoint-analysis-report',
    templateUrl: './endpoint-analysis-report.component.html',
    styleUrls: ['./endpoint-analysis-report.component.css']
})
export class EndpointAnalysisReportComponent implements OnInit, OnDestroy {
    
    public isGenerating: boolean = false;
    public generationProgress: string = '';
    public reportStats = {
        totalEndpoints: 0,
        totalServices: 0,
        totalDAOs: 0,
        totalCategories: 0,
        criticalRiskEndpoints: 0,
        highRiskEndpoints: 0
    };
    
    private currentUser: any;

    constructor(
        private excelReportService: ExcelReportGeneratorService,
        private userService: UserService,
        private notificationService: NotificationService
    ) {}

    ngOnInit(): void {
        this.currentUser = this.userService.getUser();
        this.loadReportStatistics();
    }

    ngOnDestroy(): void {
        // Cleanup if needed
    }

    public async generateReport(): Promise<void> {
        if (!this.currentUser || !this.currentUser.loginId) {
            this.notificationService.showError('User not logged in. Please log in to generate the report.');
            return;
        }

        try {
            this.isGenerating = true;
            this.generationProgress = 'Initializing report generation...';

            // Update progress
            this.generationProgress = 'Analyzing endpoint inventory...';
            await this.delay(500);

            this.generationProgress = 'Processing service layer usage...';
            await this.delay(500);

            this.generationProgress = 'Examining DAO layer patterns...';
            await this.delay(500);

            this.generationProgress = 'Performing risk assessment...';
            await this.delay(500);

            this.generationProgress = 'Generating Excel workbook...';
            const reportBlob = await this.excelReportService.generateEndpointAnalysisReport(this.currentUser.loginId);

            this.generationProgress = 'Preparing download...';
            
            // Generate filename with timestamp
            const timestamp = new Date().toISOString().replace(/[:.]/g, '').replace('T', '_').split('.')[0];
            const filename = `${this.currentUser.loginId}_endpoints_analysis_${timestamp}.xlsx`;

            // Download the file
            this.excelReportService.downloadExcelReport(reportBlob, filename);

            this.generationProgress = 'Report generated successfully!';
            this.notificationService.showSuccess(`Endpoint analysis report generated: ${filename}`);
            
            // Reset after success
            setTimeout(() => {
                this.isGenerating = false;
                this.generationProgress = '';
            }, 2000);

        } catch (error) {
            console.error('Error generating endpoint analysis report:', error);
            this.notificationService.showError('Failed to generate endpoint analysis report. Please try again.');
            this.generationProgress = 'Error occurred during report generation.';
            
            setTimeout(() => {
                this.isGenerating = false;
                this.generationProgress = '';
            }, 3000);
        }
    }

    private loadReportStatistics(): void {
        // These would typically come from a service call
        // For now, using static values based on the generated data
        this.reportStats = {
            totalEndpoints: 12,
            totalServices: 10,
            totalDAOs: 10,
            totalCategories: 6,
            criticalRiskEndpoints: 4,
            highRiskEndpoints: 7
        };
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    public getRiskLevelClass(riskLevel: string): string {
        switch (riskLevel.toLowerCase()) {
            case 'critical':
                return 'risk-critical';
            case 'high':
                return 'risk-high';
            case 'medium':
                return 'risk-medium';
            case 'low':
                return 'risk-low';
            default:
                return '';
        }
    }
}
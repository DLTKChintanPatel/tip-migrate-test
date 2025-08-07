// LINT_TAG Endpoint Analysis Report Module
'use strict';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { EndpointAnalysisReportComponent } from './endpoint-analysis-report.component';
import { ExcelReportGeneratorService } from './excel-report-generator.service';

// Import shared modules that would typically be available in the TIP application
import { DxDataGridModule, DxButtonModule, DxLoadPanelModule } from 'devextreme-angular';

@NgModule({
    declarations: [
        EndpointAnalysisReportComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        DxDataGridModule,
        DxButtonModule,
        DxLoadPanelModule
    ],
    providers: [
        ExcelReportGeneratorService
    ],
    exports: [
        EndpointAnalysisReportComponent
    ]
})
export class EndpointAnalysisReportModule { }

export default EndpointAnalysisReportModule;
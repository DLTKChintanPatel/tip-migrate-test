import { RouterModule, Router } from '@angular/router';
'use strict';
import { DataSegmentExportService } from './dataSegmentExport.service';
import { DataSegmentExportDomain } from './dataSegmentExport.domain';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataSegmentExportCommonController } from './DataSegmentExportCommon.controller';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'data-segment-export',
    templateUrl: './dataSegmentExport.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],})

export class DataSegmentExportComponent extends DataSegmentExportCommonController implements OnInit, OnDestroy {
    constructor(public domain: DataSegmentExportDomain,
        public tipSharedService: TipSharedService,
        public dataSegmentExportService: DataSegmentExportService, 
        public navigationService: NavigationService, protected router: Router) {
        super("dataSegmentExport", domain, tipSharedService, dataSegmentExportService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.validateUnAuthorizedAccess('SFEfrmSfeDataSegmentExport858', 'NOT_AUTHORIZED');
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
export class DataSegmentExportListModule {}

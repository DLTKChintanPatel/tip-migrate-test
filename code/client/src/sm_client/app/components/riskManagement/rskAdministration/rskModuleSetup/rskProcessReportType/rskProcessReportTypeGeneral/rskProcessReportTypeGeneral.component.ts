import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskProcessReportTypeGeneralService } from './rskProcessReportTypeGeneral.service';
import { RskProcessReportTypeDomain } from '../rskProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {RskProcessReportTypeCommonController} from "../rskProcessReportTypeCommon.controller";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'rsk-process-report-type-general',
    templateUrl: './rskProcessReportTypeGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskProcessReportTypeGeneral extends RskProcessReportTypeCommonController implements OnInit, OnDestroy {
    constructor(
        readonly rskProcessReportTypeGeneralService: RskProcessReportTypeGeneralService,
        angularDataService: AngularDataService,
        readonly domain: RskProcessReportTypeDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskProcessReportTypeGeneral", angularDataService, domain, navigationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();

        const currentSelectedRecord = this.domain.getCurrentSelectedRecord();
        const newRecord = this.domain.isNewRecord();
        if(isObjectNullOrEmpty(currentSelectedRecord) && !newRecord) {
            this.setRecord(currentSelectedRecord);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // Helper method to update record fields (for split ngModel bindings)
    updateRecordField(field: string, value: any) {
        this.domain.record.update(r => ({...r, [field]: value}));
        this.domain.recordIsEdited();
    }
}

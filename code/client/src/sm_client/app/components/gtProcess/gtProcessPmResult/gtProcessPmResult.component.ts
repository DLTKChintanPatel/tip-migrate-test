// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtProcessDomain } from '../gtProcess.domain';
import { GtProcessCommonController } from '../gtProcessCommon.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { GtProcessService } from '../gtProcess.service';

@Component({
    selector: 'gt-process-form-view',
    templateUrl: './gtProcessPmResult.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],})
export class GtProcessPmResult extends GtProcessCommonController implements OnInit, OnDestroy {

    constructor(gtProcessDomain: GtProcessDomain, tipSharedService: TipSharedService,
            gtProcessService: GtProcessService, notificationService: NotificationService) {
        super("gtProcessPmResult", tipSharedService.angularDataService, tipSharedService.navigationService,  tipSharedService, gtProcessService, gtProcessDomain, notificationService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

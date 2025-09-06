import { Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtProcessDomain } from '../gtProcess.domain';
import { GtProcessCommonController } from '../gtProcessCommon.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { GtProcessService } from '../gtProcess.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'gt-process-form-view',
    templateUrl: './gtProcessPmResult.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],})
export class GtProcessPmResult extends GtProcessCommonController implements OnInit, OnDestroy {

    constructor(gtProcessDomain: GtProcessDomain, angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService,
            gtProcessService: GtProcessService, notificationService: NotificationService, router: Router) {
        super("gtProcessPmResult", angularDataService, navigationService, tipSharedService, gtProcessService, gtProcessDomain, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

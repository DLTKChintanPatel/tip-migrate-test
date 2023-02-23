'use strict';
import { OnInit, OnDestroy, AfterViewInit, Component } from '@angular/core';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiskManagementDomain } from '../riskManagement.domian';
import { RiskManagementService } from '../riskManagement.svc';
import { RiskManagementCommonController } from '../riskManagementCommon.controller';
import { RskTaskPlanService } from './rskTaskPlan.svc';

@Component({
    selector: 'rsk-task-plan',
    templateUrl: './rskTaskPlanAngular.html'
})
export class RskTaskPlanComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    constructor(public rskTaskPlanService: RskTaskPlanService, domain: RiskManagementDomain, riskManagementService: RiskManagementService, 
        tipSharedService: TipSharedService, notificationService: NotificationService) {
        super("rskTaskPlan", domain, tipSharedService, notificationService, riskManagementService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
    }
}

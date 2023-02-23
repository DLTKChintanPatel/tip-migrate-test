'use strict';
import { OnInit, OnDestroy, AfterViewInit, Component } from '@angular/core';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiskManagementDomain } from '../riskManagement.domian';
import { RiskManagementService } from '../riskManagement.svc';
import { RiskManagementCommonController } from '../riskManagementCommon.controller';
import { RskApprovalsService } from './rskApprovals.svc';

@Component({
    selector: 'rsk-approvals',
    templateUrl: './rskApprovalsAngular.html'
})
export class RskApprovalsComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    constructor(public rskApprovalsService: RskApprovalsService, domain: RiskManagementDomain, riskManagementService: RiskManagementService, 
        tipSharedService: TipSharedService, notificationService: NotificationService) {
        super('rskApprovals', domain, tipSharedService, notificationService, riskManagementService);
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
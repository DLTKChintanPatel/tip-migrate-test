import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { RiskManagementDomain } from "./riskManagement.domian";
import { RiskManagementService } from "./riskManagement.svc";

import { RiskManagementCommonController } from "./riskManagementCommon.controller";

@Component({
    selector: 'risk-management',
    templateUrl: './riskManagement.html'
})
export class RiskManagementComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    thisContext: any;
    constructor( public domain: RiskManagementDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public riskManagementService: RiskManagementService) {
            super('riskmanagement', domain, tipSharedService, notificationService, riskManagementService);
            this.domain.setUserData(this.userData);
            this.thisContext = this;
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
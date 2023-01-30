import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import CmIdentificationService from "../../changeManagement/cmIdentification/cmIdentification.svc";
import { ChangeManagementDomain } from "../changeManagement.domain";
import { ChangeManagementService } from "../changeManagement.svc";
import { ChangemanagementCommonController } from "../changeManagementCommon.controller";

@Component({
    templateUrl: './cmIdentification.html',
    selector: 'cm-identification'
})
export class CmIdentificationComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {

    constructor( public domain: ChangeManagementDomain, public tipSharedService: TipSharedService, public cmIdentificationService: CmIdentificationService,
        public notificationService: NotificationService, public changeManagementService: ChangeManagementService) {
        super('cmIdentification', domain, tipSharedService, notificationService, changeManagementService);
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
import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { ChangeManagementDomain } from "./changeManagement.domain";
import { ChangeManagementService } from "./changeManagement.svc";
import { ChangemanagementCommonController } from "./changeManagementCommon.controller";

@Component({
    selector: 'change-management',
    templateUrl: './changeManagement.html'
})
export class ChangeManagementComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {

    constructor( public domain: ChangeManagementDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public changeManagementService: ChangeManagementService) {
            super('changeManagement', domain, tipSharedService, notificationService, changeManagementService);
        }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onInit();
    }

    ngAfterViewInit(): void {
        super.onDestroy();
    }

}
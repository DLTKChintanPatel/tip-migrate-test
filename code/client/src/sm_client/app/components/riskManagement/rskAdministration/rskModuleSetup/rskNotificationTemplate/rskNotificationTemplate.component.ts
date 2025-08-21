import { Component, OnDestroy, OnInit } from "@angular/core";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";

@Component({
    selector: 'rsk-notification-template',
    templateUrl: './rskNotificationTemplate.html',
    standalone: false
})
export class RskNotificationTemplateComponent extends BaseComponentController implements OnInit, OnDestroy {
    isViewOnly: boolean;

    constructor(tipSharedService: TipSharedService) {
        super('rskNotificationTemplate', tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService );
    }

    ngOnInit(): void {
        super.onInit();
        this.isViewOnly = (!this.userData.menuAccessMap.RSKfrmNotificationTemplate1124 || this.userData.menuAccessMap.RSKfrmNotificationTemplate1124.accessType !== 'E');
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

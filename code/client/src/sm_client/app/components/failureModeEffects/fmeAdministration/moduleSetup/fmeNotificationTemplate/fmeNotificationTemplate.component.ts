import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { GenericNotificationTemplate } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component";

@Component({
    selector: 'fme-notification-template',
    templateUrl: './fmeNotificationTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericNotificationTemplate
    ]
})
export class FmeNotificationTemplateComponent extends BaseComponentController implements OnInit, OnDestroy {
    isViewOnly: boolean;

    constructor(tipSharedService: TipSharedService, router: Router) {
        super('fmeNotificationTemplate', tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.isViewOnly = (!this.userData.menuAccessMap.FMEfrmNotificationTemplate1111 || this.userData.menuAccessMap.FMEfrmNotificationTemplate1111.accessType !== 'E');
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replaced NavigationService with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { GenericNotificationTemplate } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component";

@Component({
    selector: 'tcm-notification-template',
	templateUrl: './tcmNotificationTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericNotificationTemplate
    ],    
})
export class TcmNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('tcmNotificationScreen', angularDataService, navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = !this.userData.menuAccessMap["TCMfrmNotificationTemplate1010"] || this.userData.menuAccessMap["TCMfrmNotificationTemplate1010"].accessType !== 'E';
        this.moduleType = "TCM";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

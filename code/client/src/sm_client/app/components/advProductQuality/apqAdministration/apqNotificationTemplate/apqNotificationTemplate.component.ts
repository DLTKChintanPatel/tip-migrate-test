import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericNotificationTemplate } from 'src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component';

@Component({
    selector: 'apq-notification-template',
	templateUrl: './apqNotificationTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericNotificationTemplate
    ],    
})
export class ApqNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('apqNotificationScreen', angularDataService, navigationService, null, tipSharedService, router );
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = (!this.userData.menuAccessMap["APQfrmNotificationTemplate1080"] || this.userData.menuAccessMap["APQfrmNotificationTemplate1080"].accessType !== 'E');
        this.moduleType = "APQ";
     }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

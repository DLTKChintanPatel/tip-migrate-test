import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { GenericNotificationTemplate } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component";

@Component({
    selector: 'cm-notification-template',
	templateUrl: './cmNotificationTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericNotificationTemplate
    ]    
})
export class CmNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('cmNotificationScreen', angularDataService, navigationService, null, tipSharedService , router);
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = (!this.userData.menuAccessMap["CMfrmCmNotificationTemplate1135"]
        || this.userData.menuAccessMap["CMfrmCmNotificationTemplate1135"].accessType !== 'E');

         this.moduleType = "CM";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

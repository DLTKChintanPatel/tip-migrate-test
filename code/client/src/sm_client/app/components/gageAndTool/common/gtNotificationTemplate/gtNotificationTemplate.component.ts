import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { GenericNotificationTemplate } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component";

@Component({
    selector: 'gt-notification-template',
	templateUrl: './gtNotificationTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericNotificationTemplate
    ],    
})
export class GtNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('gtNotificationScreen', angularDataService, navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = !this.userData.gtData.gtAccessMap.GTfrmNotificationTemplate475 || this.userData.gtData.gtAccessMap.GTfrmNotificationTemplate475.accessType !== 'E';
        this.moduleType = "GT";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

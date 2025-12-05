import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { GenericNotificationTemplate } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component";

@Component({
    selector: 'ch-notification-template',
	templateUrl: './chNotificationTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericNotificationTemplate
    ]    
})
export class ChNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('chNotificationScreen', angularDataService, navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = !this.userData.menuAccessMap["CHfrmNotificationTemplate506"] || this.userData.menuAccessMap["CHfrmNotificationTemplate506"].accessType !== 'E';
        this.moduleType = "CH";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

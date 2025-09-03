import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from "../../../baseComponent.controller";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericNotificationTemplate } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component";

@Component({
    selector: 'sn-notification-template',
	templateUrl: './snNotificationTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule;
        GenericNotificationTemplate
    ]
})
export class SnNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('snNotificationScreen', angularDataService, navigationService, null, tipSharedService );
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = !this.userData.menuAccessMap["SNfrmNotificationTemplate482"] || this.userData.menuAccessMap["SNfrmNotificationTemplate482"].accessType !== 'E';
        this.moduleType = "SN";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

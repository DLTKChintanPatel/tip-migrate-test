import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from "../../../baseComponent.controller";


@Component({
    selector: 'sn-notification-template',
	templateUrl: './snNotificationTemplate.html'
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
}
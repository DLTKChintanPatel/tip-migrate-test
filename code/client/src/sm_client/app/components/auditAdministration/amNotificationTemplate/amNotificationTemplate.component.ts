import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";


@Component({
    selector: 'am-notification-template',
	templateUrl: './amNotificationTemplate.html'
})
export class AmNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('amNotificationScreen', angularDataService, navigationService, null, tipSharedService );
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = !this.userData.menuAccessMap["AMfrmNotificationTemplate472"] || this.userData.menuAccessMap["AMfrmNotificationTemplate472"].accessType !== 'E';
        this.moduleType = "AM";

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";

@Component({
    selector: 'ch-notification-template',
    templateUrl: './chNotificationTemplate.html',
    standalone: false
})
export class ChNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('chNotificationScreen', angularDataService, uiRouter, null, tipSharedService );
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
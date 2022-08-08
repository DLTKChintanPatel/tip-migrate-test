import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import DataService from "../../../common/dataservice/dataService";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";



@Component({
    selector: 'ch-notification-template',
	templateUrl: './chNotificationTemplate.html'
})
export class ChNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(dataService: DataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('chNotificationScreen', dataService, uiRouter, null, tipSharedService );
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
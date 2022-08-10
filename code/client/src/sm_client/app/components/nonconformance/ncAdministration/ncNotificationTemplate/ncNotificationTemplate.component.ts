import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from "src/sm_client/app/common/dataservice/dataService";
import BaseComponentController from "../../../baseComponent.controller";


@Component({
    selector: 'nc-notification-template',
	templateUrl: './ncNotificationTemplate.html'
})
export class NcNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(dataService: DataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('ncNotificationScreen', dataService, uiRouter, null, tipSharedService );
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = !this.userData.menuAccessMap["NCfrmNotificationTemplate372"] || this.userData.menuAccessMap["NCfrmNotificationTemplate372"].accessType !== 'E';
        this.moduleType = "NC";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
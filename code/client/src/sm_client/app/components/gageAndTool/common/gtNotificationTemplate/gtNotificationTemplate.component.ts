import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from "src/sm_client/app/common/dataservice/dataService";
import BaseComponentController from "../../../baseComponent.controller";


@Component({
    selector: 'gt-notification-template',
	templateUrl: './gtNotificationTemplate.html'
})
export class GtNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(dataService: DataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('gtNotificationScreen', dataService, uiRouter, null, tipSharedService );
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = !this.userData.gtData.gtAccessMap.GTfrmNotificationTemplate475 || this.userData.gtData.gtAccessMap.GTfrmNotificationTemplate475.accessType !== 'E';
        this.moduleType = "GT";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
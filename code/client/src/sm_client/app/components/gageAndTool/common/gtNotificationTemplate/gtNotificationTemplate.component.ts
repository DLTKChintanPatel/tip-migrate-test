import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../../baseComponent.controller";


@Component({
    selector: 'gt-notification-template',
    templateUrl: './gtNotificationTemplate.html',
    standalone: false
})
export class GtNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('gtNotificationScreen', angularDataService, uiRouter, null, tipSharedService );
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
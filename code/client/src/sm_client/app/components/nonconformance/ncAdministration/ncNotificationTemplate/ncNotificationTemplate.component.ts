import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../../baseComponent.controller";


@Component({
    selector: 'nc-notification-template',
    templateUrl: './ncNotificationTemplate.html',
    standalone: false
})
export class NcNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('ncNotificationScreen', angularDataService, uiRouter, null, tipSharedService );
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
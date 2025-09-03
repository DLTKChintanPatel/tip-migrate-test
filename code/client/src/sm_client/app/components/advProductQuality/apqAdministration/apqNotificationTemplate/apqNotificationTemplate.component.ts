import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";

@Component({
    selector: 'apq-notification-template',
    templateUrl: './apqNotificationTemplate.html',
    standalone: false
})
export class ApqNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('apqNotificationScreen', angularDataService, uiRouter, null, tipSharedService );
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = (!this.userData.menuAccessMap["APQfrmNotificationTemplate1080"] || this.userData.menuAccessMap["APQfrmNotificationTemplate1080"].accessType !== 'E');
        this.moduleType = "APQ";
     }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
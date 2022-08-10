import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";

@Component({
    selector: 'apq-notification-template',
	templateUrl: './apqNotificationTemplate.html'
})
export class ApqNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(dataService: DataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('apqNotificationScreen', dataService, uiRouter, null, tipSharedService );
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
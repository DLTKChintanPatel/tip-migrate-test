import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";

@Component({
    selector: 'tcm-notification-template',
	templateUrl: './tcmNotificationTemplate.html'
})
export class TcmNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(dataService: DataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('tcmNotificationScreen', dataService, uiRouter, null, tipSharedService );
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = !this.userData.menuAccessMap["TCMfrmNotificationTemplate1010"] || this.userData.menuAccessMap["TCMfrmNotificationTemplate1010"].accessType !== 'E';
        this.moduleType = "TCM";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
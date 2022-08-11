import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from "src/sm_client/app/common/dataservice/dataService";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";


@Component({
    selector: 'cm-notification-template',
	templateUrl: './cmNotificationTemplate.html'
})
export class CmNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(dataService: DataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('cmNotificationScreen', dataService, uiRouter, null, tipSharedService );
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = (!this.userData.menuAccessMap["CMfrmCmNotificationTemplate1135"]
        || this.userData.menuAccessMap["CMfrmCmNotificationTemplate1135"].accessType !== 'E');

         this.moduleType = "CM";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
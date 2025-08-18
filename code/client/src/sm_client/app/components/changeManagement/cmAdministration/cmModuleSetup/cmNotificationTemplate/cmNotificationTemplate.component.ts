import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";


@Component({
    selector: 'cm-notification-template',
	templateUrl: './cmNotificationTemplate.html'
})
export class CmNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('cmNotificationScreen', angularDataService, navigationService, null, tipSharedService );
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
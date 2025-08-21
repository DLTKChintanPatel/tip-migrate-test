import { Component, OnDestroy, OnInit } from "@angular/core";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'ca-notification-template',
	templateUrl: './caNotificationTemplate.html',
    standalone: false
})
export class CaNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: boolean;
    moduleType: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('caNotificationScreen', angularDataService, navigationService, null, tipSharedService );
    }

    ngOnInit(): void {
        super.onInit();
        this.viewOnly = !this.userData.menuAccessMap["CAfrmNotificationTemplate416"] || this.userData.menuAccessMap["CAfrmNotificationTemplate416"].accessType !== 'E';
        this.moduleType = "CA";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
export class GenericNotificationTemplateModule {}

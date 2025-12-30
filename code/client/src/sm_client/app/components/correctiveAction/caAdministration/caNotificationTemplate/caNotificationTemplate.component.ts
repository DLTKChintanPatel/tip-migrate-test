import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, WritableSignal } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericNotificationTemplate } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component";

@Component({
    selector: 'ca-notification-template',
	templateUrl: './caNotificationTemplate.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericNotificationTemplate
    ],
})
export class CaNotificationTemplate extends BaseComponentController implements OnInit, OnDestroy {

    viewOnly: WritableSignal<boolean> = signal(false);
    moduleType: WritableSignal<string> = signal('CA');

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('caNotificationScreen', angularDataService, navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        const hasEditAccess = this.userData.menuAccessMap["CAfrmNotificationTemplate416"]?.accessType === 'E';
        this.viewOnly.set(!hasEditAccess);
        this.moduleType.set("CA");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

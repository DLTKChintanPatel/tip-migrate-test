import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { GenericNotificationTemplate } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genericNotificationTemplate.component";

@Component({
    selector: 'rsk-notification-template',
    templateUrl: './rskNotificationTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericNotificationTemplate
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskNotificationTemplateComponent extends BaseComponentController implements OnInit, OnDestroy {
    readonly isViewOnly = signal(false);

    constructor(
        readonly tipSharedService: TipSharedService,
        router: Router
    ) {
        super('rskNotificationTemplate', tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.isViewOnly.set(this.userData.menuAccessMap.RSKfrmNotificationTemplate1124?.accessType !== 'E');
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

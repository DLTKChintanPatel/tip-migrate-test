import { Component, OnInit, ChangeDetectionStrategy, Input, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceCommonController } from './genericCodeMaintenanceCommon.controller';

@Component({
	selector: 'tip-code-maintenance',
	templateUrl: './genericCodeMaintenance.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class GenericCodeMaintenanceComponent extends GenericCodeMaintenanceCommonController implements OnInit{
	titleLabel = input<string>("");
    customTitleLabel = input<boolean>(false);
	@Input() domain: CodeMaintenanceDomainInterface<any, any>;
	lang = input.required<Map<string, string>>();
    ignoreAccessCheck = input<boolean>(false);

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, public tipSharedService: TipSharedService, router: Router) {
        super("genericFormView", angularDataService, navigationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit(this.domain);
        this.setAccessType();

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, "GT_ASSET_TYPE_STOCK_ROOM_COMBO_CHANGED", () => {
            this.setAccessType();
        });
    }

    setAccessType() {
        if (!this.ignoreAccessCheck()) {
            this.setAccess();
        }
    }

}

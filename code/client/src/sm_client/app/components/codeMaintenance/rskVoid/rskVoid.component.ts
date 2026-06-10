import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {RskVoidService} from './rskVoid.service';
import {RskVoidDomain} from './rskVoid.domain';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'rsk-void',
    templateUrl: './rskVoid.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskVoid extends BaseComponentController implements OnInit, OnDestroy{
	readonly headerButtonRowComponent = viewChild<GenericCodeMaintenanceHeaderButtonRowComponent>(GenericCodeMaintenanceHeaderButtonRowComponent);

    constructor(
        readonly domain: RskVoidDomain,
        rskVoidService: RskVoidService,
        angularDataService: AngularDataService,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskVoid", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

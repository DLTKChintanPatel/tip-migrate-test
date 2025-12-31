import { Component, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
import {CaEscalationDomain} from './caEscalation.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';

@Component({
	selector: 'ca-escalation',
    templateUrl: './caEscalation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ]
})
export class CaEscalation extends BaseComponentController {
    domain: CaEscalationDomain;
	headerButtonRowComponent = viewChild(GenericCodeMaintenanceHeaderButtonRowComponent);

    constructor(caEscalationDomain: CaEscalationDomain, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caEscalation", tipSharedService.angularDataService, navigationService, caEscalationDomain, tipSharedService, router);
        this.domain = caEscalationDomain;
        this.angularDataService =  tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    onInit(): void {
        super.onInit();
    }
}

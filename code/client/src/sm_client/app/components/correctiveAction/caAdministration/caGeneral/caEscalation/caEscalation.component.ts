'use strict';
import { Component, ViewChild, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router removed
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
import {CaEscalationDomain} from './caEscalation.domain';
import { CaEscalationService } from './caEscalation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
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
    vari = signal<any[]>([]);
    domain = signal<CaEscalationDomain>(null);
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(private caEscalationService: CaEscalationService,
        caEscalationDomain: CaEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caEscalation", tipSharedService.angularDataService, navigationService, caEscalationDomain, tipSharedService, router);
        this.domain.set(caEscalationDomain);
        this.angularDataService =  tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari.set(this.angularDataService.returnLanguage());
        this.domain().onBusinessUnitUpdated(this.userData);
    }

    onInit(): void {
        super.onInit();
    }
}

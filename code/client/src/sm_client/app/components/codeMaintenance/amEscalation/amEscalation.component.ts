// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {AmEscalationService} from './amEscalation.service';
import {AmEscalationDomain} from './amEscalation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'am-escalation',
    templateUrl: './amEscalation.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent,
    CodeMaintenanceComponent,
    CodeMaintenanceHeaderButtonRowComponent,
    CodeMaintenanceTabsComponent
  ]
  })
export class AmEscalation extends BaseComponentController implements OnInit, OnDestroy{
    amEscalationService: AmEscalationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AmEscalationDomain;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(amEscalationService: AmEscalationService, angularDataService: AngularDataService,
        amEscalationDomain: AmEscalationDomain,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("amEscalation", angularDataService, navigationService, amEscalationDomain, tipSharedService);

        this.domain = amEscalationDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.amEscalationService = amEscalationService;
        this.vari = this.angularDataService.returnLanguage();

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}

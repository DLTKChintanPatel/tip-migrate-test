'use strict';
import { ChangeDetectionStrategy, Component, Inject, OnDestroy, OnInit, ViewChild, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';
import { Router } from '@angular/router';
import {CaVoidService} from './caVoid.service';
import {CaVoidDomain} from './caVoid.domain';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'ca-void',
    templateUrl: './caVoid.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class CaVoid extends BaseComponentController implements OnInit, OnDestroy{
    caVoidService: CaVoidService;
    angularDataService: AngularDataService;
    domain = signal<CaVoidDomain>(null);
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(caVoidService: CaVoidService, angularDataService: AngularDataService,
        caVoidDomain: CaVoidDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caVoid", angularDataService, navigationService, caVoidDomain, tipSharedService, router);

        this.domain.set(caVoidDomain);
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.caVoidService = caVoidService;
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain().onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

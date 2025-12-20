'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Router, RouterModule } from '@angular/router';

// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';
import {ProcessToCommonRelationService} from './processToCommonRelation.service';
import {ProcessToCommonRelationDomain} from './processToCommonRelation.domain';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'process-to-common-relation',
    templateUrl: './processToCommonRelation.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent,
    RouterModule
  ]
  })
export class ProcessToCommonRelation extends BaseComponentController implements OnInit, OnDestroy{
    processToCommonRelationService: ProcessToCommonRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProcessToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(processToCommonRelationService: ProcessToCommonRelationService,
        processToCommonRelationDomain: ProcessToCommonRelationDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("processToCommonRelation", tipSharedService.angularDataService, tipSharedService.navigationService, processToCommonRelationDomain, tipSharedService, router);

        this.domain = processToCommonRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.processToCommonRelationService = processToCommonRelationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

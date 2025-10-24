'use strict';

import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import * as lodash from 'lodash';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';
import { Router } from '@angular/router';import {PartGroupToCommonRelationService} from './partGroupToCommonRelation.service';
import {PartGroupToCommonRelationDomain} from './partGroupToCommonRelation.domain';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';

import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
@Component({
	selector: 'part-group-to-common-relation',
    templateUrl: './partGroupToCommonRelation.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent,
    FormsModule,
    RouterModule
  ],
    
  })

export class PartGroupToCommonRelation extends BaseComponentController implements OnInit, OnDestroy{

    partGroupToCommonRelationService: PartGroupToCommonRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: PartGroupToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(partGroupToCommonRelationService: PartGroupToCommonRelationService, angularDataService: AngularDataService,
        partGroupToCommonRelationDomain: PartGroupToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("partGroupToCommonRelation", angularDataService, navigationService, partGroupToCommonRelationDomain, tipSharedService, router);

        this.domain = partGroupToCommonRelationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.partGroupToCommonRelationService = partGroupToCommonRelationService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.setAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setAccess(){
        this.validateUnAuthorizedAccess("IPfrmIpPgrpToCrit121");
    }

}// Missing CommonModule export

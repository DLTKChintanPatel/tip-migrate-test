'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {AmAuditTypeToCommonRelationService} from './amAuditTypeToCommonRelation.service';
import {AmAuditTypeToCommonRelationDomain} from './amAuditTypeToCommonRelation.domain';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'am-audit-type-to-common-relation',
    templateUrl: './amAuditTypeToCommonRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ]
  })
export class AmAuditTypeToCommonRelation extends BaseComponentController implements OnInit, OnDestroy{
    amAuditTypeToCommonRelationService: AmAuditTypeToCommonRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AmAuditTypeToCommonRelationDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(amAuditTypeToCommonRelationService: AmAuditTypeToCommonRelationService, angularDataService: AngularDataService,
        amAuditTypeToCommonRelationDomain: AmAuditTypeToCommonRelationDomain, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("amAuditTypeToCommonRelation", angularDataService, navigationService, amAuditTypeToCommonRelationDomain, tipSharedService, router);

        this.domain = amAuditTypeToCommonRelationDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.amAuditTypeToCommonRelationService = amAuditTypeToCommonRelationService;
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

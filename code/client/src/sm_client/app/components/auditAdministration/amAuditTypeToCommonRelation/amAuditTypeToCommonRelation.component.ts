// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {AmAuditTypeToCommonRelationService} from './amAuditTypeToCommonRelation.service';
import {AmAuditTypeToCommonRelationDomain} from './amAuditTypeToCommonRelation.domain';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'am-audit-type-to-common-relation',
    templateUrl: './amAuditTypeToCommonRelation.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class AmAuditTypeToCommonRelation extends BaseComponentController implements OnInit, OnDestroy{
    amAuditTypeToCommonRelationService: AmAuditTypeToCommonRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AmAuditTypeToCommonRelationDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(amAuditTypeToCommonRelationService: AmAuditTypeToCommonRelationService, angularDataService: AngularDataService,
        amAuditTypeToCommonRelationDomain: AmAuditTypeToCommonRelationDomain, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("amAuditTypeToCommonRelation", angularDataService, navigationService, amAuditTypeToCommonRelationDomain, tipSharedService);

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

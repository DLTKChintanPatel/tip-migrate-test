'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { PartGroupToCommonCritDomain } from './amPartGroupToCommonRelation.domain';
import { PartGroupToCommonCritService } from './amPartGroupToCommonRelation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'part-group-to-common-crit',
    templateUrl: './amPartGroupToCommonRelation.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ]
  })
export class PartGroupToCommonCrit extends BaseComponentController implements OnInit, OnDestroy{
    partGroupToCommonCritService: PartGroupToCommonCritService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: PartGroupToCommonCritDomain;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(partGroupToCommonCritService: PartGroupToCommonCritService, angularDataService: AngularDataService,
        partGroupToCommonCritDomain: PartGroupToCommonCritDomain,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("partGroupToCommonCrit", angularDataService, navigationService, partGroupToCommonCritDomain, tipSharedService, router);

        this.domain = partGroupToCommonCritDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.partGroupToCommonCritService = partGroupToCommonCritService;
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

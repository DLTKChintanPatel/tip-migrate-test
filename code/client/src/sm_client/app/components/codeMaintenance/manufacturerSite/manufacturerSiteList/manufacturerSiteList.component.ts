'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ManufacturerSiteListService } from './manufacturerSiteList.service';
import {ManufacturerSiteDomain, ManufacturerSiteDomainEventTypes} from '../manufacturerSite.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import {ChManufacturerSite} from "src/sm_client/app/common/dataservice/domain/chManufacturerSite.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'manufacturer-site-list',
	templateUrl: './manufacturerSiteList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class ManufacturerSiteList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    manufacturerSiteListService: ManufacturerSiteListService;
    domain: ManufacturerSiteDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<ChManufacturerSite> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(manufacturerSiteListService: ManufacturerSiteListService, angularDataService: AngularDataService,
        manufacturerSiteDomain: ManufacturerSiteDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("manufacturerSiteList", angularDataService, navigationService, manufacturerSiteDomain, tipSharedService, router);

        this.manufacturerSiteListService = manufacturerSiteListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.MANUFACTURER_SITE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MANUFACTURER_SITE_GRID_GENERIC_NAME;

        this.domain = manufacturerSiteDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<ChManufacturerSite, ManufacturerSiteDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.manufacturerSiteListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

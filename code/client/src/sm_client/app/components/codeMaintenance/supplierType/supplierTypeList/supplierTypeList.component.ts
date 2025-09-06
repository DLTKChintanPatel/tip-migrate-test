'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SupplierTypeListService } from './supplierTypeList.service';
import {SupplierTypeDomain, SupplierTypeDomainEventTypes} from '../supplierType.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { SrVendorType } from 'src/sm_client/app/common/dataservice/domain/SrVendorType.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'supplier-type-list',
	templateUrl: './supplierTypeList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class SupplierTypeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    supplierTypeListService: SupplierTypeListService;
    domain: SupplierTypeDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<SrVendorType> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(supplierTypeListService: SupplierTypeListService, angularDataService: AngularDataService,
        supplierTypeDomain: SupplierTypeDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("supplierTypeList", angularDataService, navigationService, supplierTypeDomain, tipSharedService, router);

        this.supplierTypeListService = supplierTypeListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_TYPE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_TYPE_GRID_GENERIC_NAME;

        this.domain = supplierTypeDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<SrVendorType, SupplierTypeDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.supplierTypeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

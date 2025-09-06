'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CapabilityCodeListService } from './capabilityCodeList.service';
import {CapabilityCodeDomain, CapabilityCodeDomainEventTypes} from '../capabilityCode.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { SrPCodeStatus } from 'src/sm_client/app/common/dataservice/domain/SrPCodeStatus.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'capability-code-list',
	templateUrl: './capabilityCodeList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class CapabilityCodeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    capabilityCodeListService: CapabilityCodeListService;
    domain: CapabilityCodeDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<SrPCodeStatus> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(capabilityCodeListService: CapabilityCodeListService, angularDataService: AngularDataService,
        capabilityCodeDomain: CapabilityCodeDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("capabilityCodeList", angularDataService, navigationService, capabilityCodeDomain, tipSharedService, router);

        this.capabilityCodeListService = capabilityCodeListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CAPABILITY_CODE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CAPABILITY_CODE_GRID_GENERIC_NAME;

        this.domain = capabilityCodeDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<SrPCodeStatus, CapabilityCodeDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.capabilityCodeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

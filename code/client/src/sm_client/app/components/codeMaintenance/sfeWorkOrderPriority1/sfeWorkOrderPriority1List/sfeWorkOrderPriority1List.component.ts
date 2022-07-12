// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { SfeWorkOrderPriority1ListService } from './sfeWorkOrderPriority1List.service';
import {SfeWorkOrderPriority1Domain, SfeWorkOrderPriority1DomainEventTypes} from '../sfeWorkOrderPriority1.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { SfeWorkOrderPriority } from 'src/sm_client/app/common/dataservice/domain/SfeWorkOrderPriority.model';

@Component({
	selector: 'sfe-work-order-priority1-list',
	templateUrl: './sfeWorkOrderPriority1List.html'
  })
export class SfeWorkOrderPriority1List extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    sfeWorkOrderPriority1ListService: SfeWorkOrderPriority1ListService;
    domain: SfeWorkOrderPriority1Domain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<SfeWorkOrderPriority> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(sfeWorkOrderPriority1ListService: SfeWorkOrderPriority1ListService, dataService: DataService,
        sfeWorkOrderPriority1Domain: SfeWorkOrderPriority1Domain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("sfeWorkOrderPriority1List", dataService, uiRouter, sfeWorkOrderPriority1Domain, tipSharedService);

        this.sfeWorkOrderPriority1ListService = sfeWorkOrderPriority1ListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_ORDER_PRIORITY_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_ORDER_PRIORITY_GRID_GENERIC_NAME;

        this.domain = sfeWorkOrderPriority1Domain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<SfeWorkOrderPriority, SfeWorkOrderPriority1DomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.sfeWorkOrderPriority1ListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

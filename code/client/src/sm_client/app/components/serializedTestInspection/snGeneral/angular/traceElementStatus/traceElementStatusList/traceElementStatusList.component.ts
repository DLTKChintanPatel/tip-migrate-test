// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TraceElementStatusListService } from './traceElementStatusList.service';
import {TraceElementStatusDomain, TraceElementStatusDomainEventTypes} from '../traceElementStatus.domain';
import {UIRouter} from '@uirouter/angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TraceElementQueryResponseObj } from 'src/sm_client/app/common/dataservice/dto/traceElementQueryResponseObj.model';

@Component({
	selector: 'trace-element-status-list',
	templateUrl: './traceElementStatusList.html'
  })
export class TraceElementStatusList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    traceElementStatusListService: TraceElementStatusListService;
    domain: TraceElementStatusDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TraceElementQueryResponseObj> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(traceElementStatusListService: TraceElementStatusListService, 
            traceElementStatusDomain: TraceElementStatusDomain, tipSharedService: TipSharedService) {
        super("traceElementStatusList", tipSharedService.dataService, tipSharedService.uiRouter, traceElementStatusDomain, tipSharedService);

        this.traceElementStatusListService = traceElementStatusListService;

        // Add your grid container and generic name. //TODO
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TRACE_ELEMENT_STATUS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TRACE_ELEMENT_STATUS_GRID_GENERIC_NAME;

        this.domain = traceElementStatusDomain;
        this.dataService = tipSharedService.dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TraceElementQueryResponseObj, TraceElementStatusDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.traceElementStatusListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

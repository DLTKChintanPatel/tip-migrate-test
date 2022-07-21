// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ProcessToDefectRelationListService } from './processToDefectRelationList.service';
import {ProcessToDefectRelationDomain, ProcessToDefectRelationDomainEventTypes} from '../processToDefectRelation.domain';
import {UIRouter} from '@uirouter/angular';

import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';

@Component({
	selector: 'process-to-defect-relation-list',
	templateUrl: './processToDefectRelationList.html'
  })
export class ProcessToDefectRelationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    processToDefectRelationListService: ProcessToDefectRelationListService;
    domain: ProcessToDefectRelationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(processToDefectRelationListService: ProcessToDefectRelationListService, dataService: DataService,
        processToDefectRelationDomain: ProcessToDefectRelationDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("processToDefectRelationList", dataService, uiRouter, processToDefectRelationDomain, tipSharedService);

        this.processToDefectRelationListService = processToDefectRelationListService;

        // Add your grid container and generic name.
        // this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_DEFECT_RELATION_GRID_CONTAINER;
        // this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_DEFECT_RELATION_GRID_GENERIC_NAME;
        this.gridInfo.gridContainer = "PROCESS_TO_DEFECT_RELATION_GRID_CONTAINER";
        this.gridInfo.gridGenericName = "PROCESS_TO_DEFECT_RELATION_GRID_GENERIC_NAME";

        this.domain = processToDefectRelationDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, ProcessToDefectRelationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.processToDefectRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

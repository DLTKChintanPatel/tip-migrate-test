// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';
import { RiPriorityByInspectionListService } from './riPriorityByInspectionList.service';
import {RiPriorityByInspectionDomain, RiPriorityByInspectionDomainEventTypes} from '../riPriorityByInspection.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { RiPriorityByInspDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityByInspDTO.model';

@Component({
	selector: 'ri-priority-by-inspection-list',
	templateUrl: './riPriorityByInspectionList.html'
  })
export class RiPriorityByInspectionList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riPriorityByInspectionListService: RiPriorityByInspectionListService;
    domain: RiPriorityByInspectionDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<RiPriorityByInspDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(riPriorityByInspectionListService: RiPriorityByInspectionListService, dataService: DataService,
        riPriorityByInspectionDomain: RiPriorityByInspectionDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("riPriorityByInspectionList", dataService, uiRouter, riPriorityByInspectionDomain, tipSharedService);

        this.riPriorityByInspectionListService = riPriorityByInspectionListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_PRIORITY_BY_INSPECTION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_PRIORITY_BY_INSPECTION_GRID_GENERIC_NAME;

        this.domain = riPriorityByInspectionDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RiPriorityByInspDTO, RiPriorityByInspectionDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.riPriorityByInspectionListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

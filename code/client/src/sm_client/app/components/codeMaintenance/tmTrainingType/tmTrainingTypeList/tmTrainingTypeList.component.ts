
// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { TmTrainingTypeListService } from './tmTrainingTypeList.service';
import {TmTrainingTypeDomain, TmTrainingTypeDomainEventTypes} from '../tmTrainingType.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TmTrainingType } from 'src/sm_client/app/common/dataservice/domain/TmTrainingType.model';

@Component({
	selector: 'tm-training-type-list',
	templateUrl: './tmTrainingTypeList.html'
  })
export class TmTrainingTypeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    tmTrainingTypeListService: TmTrainingTypeListService;
    domain: TmTrainingTypeDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TmTrainingType> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(tmTrainingTypeListService: TmTrainingTypeListService, dataService: DataService,
        tmTrainingTypeDomain: TmTrainingTypeDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("tmTrainingTypeList", dataService, uiRouter, tmTrainingTypeDomain, tipSharedService);

        this.tmTrainingTypeListService = tmTrainingTypeListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_TRAINING_TYPE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_TRAINING_TYPE_GRID_GENERIC_NAME;

        this.domain = tmTrainingTypeDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TmTrainingType, TmTrainingTypeDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.tmTrainingTypeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

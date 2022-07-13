// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { TmTrainingMethodListService } from './tmTrainingMethodList.service';
import {TmTrainingMethodDomain, TmTrainingMethodDomainEventTypes} from '../tmTrainingMethod.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { TmTrainingMethod } from 'src/sm_client/app/common/dataservice/domain/tmTrainingMethod.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

@Component({
	selector: 'tm-training-method-list',
	templateUrl: './tmTrainingMethodList.html'
  })
export class TmTrainingMethodList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    tmTrainingMethodListService: TmTrainingMethodListService;
    domain: TmTrainingMethodDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(tmTrainingMethodListService: TmTrainingMethodListService, dataService: DataService,
        tmTrainingMethodDomain: TmTrainingMethodDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("tmTrainingMethodList", dataService, uiRouter, tmTrainingMethodDomain, tipSharedService);

        this.tmTrainingMethodListService = tmTrainingMethodListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_TRAINING_METHOD_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_TRAINING_METHOD_GRID_GENERIC_NAME;

        this.domain = tmTrainingMethodDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TmTrainingMethod, TmTrainingMethodDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.tmTrainingMethodListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

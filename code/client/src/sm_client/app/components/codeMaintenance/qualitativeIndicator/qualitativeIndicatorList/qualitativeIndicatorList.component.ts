// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { QualitativeIndicatorListService } from './qualitativeIndicatorList.service';
import {QualitativeIndicatorDomain, QualitativeIndicatorDomainEventTypes} from '../qualitativeIndicator.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { SrQICCodes } from 'src/sm_client/app/common/dataservice/domain/SrQICCodes.model';

@Component({
	selector: 'qualitative-indicator-list',
	templateUrl: './qualitativeIndicatorList.html'
  })
export class QualitativeIndicatorList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    qualitativeIndicatorListService: QualitativeIndicatorListService;
    domain: QualitativeIndicatorDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<SrQICCodes> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(qualitativeIndicatorListService: QualitativeIndicatorListService, dataService: DataService,
        qualitativeIndicatorDomain: QualitativeIndicatorDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("qualitativeIndicatorList", dataService, uiRouter, qualitativeIndicatorDomain, tipSharedService);

        this.qualitativeIndicatorListService = qualitativeIndicatorListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.QUALITATIVE_INDICATOR_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.QUALITATIVE_INDICATOR_GRID_GENERIC_NAME;

        this.domain = qualitativeIndicatorDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<SrQICCodes, QualitativeIndicatorDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.qualitativeIndicatorListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

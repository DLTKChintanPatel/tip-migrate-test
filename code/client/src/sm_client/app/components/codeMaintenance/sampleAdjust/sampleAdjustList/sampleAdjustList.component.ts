// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { SampleAdjustListService } from './sampleAdjustList.service';
import {SampleAdjustDomain, SampleAdjustDomainEventTypes} from '../sampleAdjust.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import {GAutoLevelDTO} from "../../../../common/dataservice/domain/GAutoLevelDTO.model";

@Component({
	selector: 'sample-adjust-list',
	templateUrl: './sampleAdjustList.html'
  })
export class SampleAdjustList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    sampleAdjustListService: SampleAdjustListService;
    domain: SampleAdjustDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(sampleAdjustListService: SampleAdjustListService, dataService: DataService,
        sampleAdjustDomain: SampleAdjustDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("sampleAdjustList", dataService, uiRouter, sampleAdjustDomain, tipSharedService);

        this.sampleAdjustListService = sampleAdjustListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_ADJUST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_ADJUST_GRID_GENERIC_NAME;

        this.domain = sampleAdjustDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GAutoLevelDTO, SampleAdjustDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.sampleAdjustListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

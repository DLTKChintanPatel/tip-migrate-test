'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SampleAdjustListService } from './sampleAdjustList.service';
import {SampleAdjustDomain, SampleAdjustDomainEventTypes} from '../sampleAdjust.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import {GAutoLevelDTO} from "src/sm_client/app/common/dataservice/dto/gAutoLevelDTO.model";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'sample-adjust-list',
	templateUrl: './sampleAdjustList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class SampleAdjustList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    sampleAdjustListService: SampleAdjustListService;
    domain: SampleAdjustDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(sampleAdjustListService: SampleAdjustListService, angularDataService: AngularDataService,
        sampleAdjustDomain: SampleAdjustDomain,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("sampleAdjustList", angularDataService, navigationService, sampleAdjustDomain, tipSharedService, router);

        this.sampleAdjustListService = sampleAdjustListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_ADJUST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_ADJUST_GRID_GENERIC_NAME;

        this.domain = sampleAdjustDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GAutoLevelDTO, SampleAdjustDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.sampleAdjustListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

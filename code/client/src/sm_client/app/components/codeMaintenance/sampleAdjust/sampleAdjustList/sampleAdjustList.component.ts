'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SampleAdjustListService } from './sampleAdjustList.service';
import {SampleAdjustDomain, SampleAdjustDomainEventTypes} from '../sampleAdjust.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import {GAutoLevelDTO} from "src/sm_client/app/common/dataservice/dto/gAutoLevelDTO.model";
@Component({
	selector: 'sample-adjust-list',
	templateUrl: './sampleAdjustList.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceListComponent
    ]
})
export class SampleAdjustList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    sampleAdjustListService: SampleAdjustListService;
    domain: SampleAdjustDomain;
    angularDataService: AngularDataService;
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    refreshDataSource = signal<number>(0);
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
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GAutoLevelDTO, SampleAdjustDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.sampleAdjustListService.getListGridColumns(this.lang()),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
        // prepareDefaultCodeMaintenanceGrid mutates gridInfo in place (same reference), so the OnPush
        // child's signal input never detects a change. Incrementing refreshDataSource triggers the child
        // to re-evaluate its template and pick up the populated gridConfig.
        this.refreshDataSource.update(val => val + 1);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { QualitativeIndicatorListService } from './qualitativeIndicatorList.service';
import {QualitativeIndicatorDomain, QualitativeIndicatorDomainEventTypes} from '../qualitativeIndicator.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { SrQICCodes } from 'src/sm_client/app/common/dataservice/domain/SrQICCodes.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'qualitative-indicator-list',
	templateUrl: './qualitativeIndicatorList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class QualitativeIndicatorList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    qualitativeIndicatorListService: QualitativeIndicatorListService;
    domain: QualitativeIndicatorDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<SrQICCodes> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(qualitativeIndicatorListService: QualitativeIndicatorListService, angularDataService: AngularDataService,
        qualitativeIndicatorDomain: QualitativeIndicatorDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("qualitativeIndicatorList", angularDataService, navigationService, qualitativeIndicatorDomain, tipSharedService, router);

        this.qualitativeIndicatorListService = qualitativeIndicatorListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.QUALITATIVE_INDICATOR_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.QUALITATIVE_INDICATOR_GRID_GENERIC_NAME;

        this.domain = qualitativeIndicatorDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<SrQICCodes, QualitativeIndicatorDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.qualitativeIndicatorListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

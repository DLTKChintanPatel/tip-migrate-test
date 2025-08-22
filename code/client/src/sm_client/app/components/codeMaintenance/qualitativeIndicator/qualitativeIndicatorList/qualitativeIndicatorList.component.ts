// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { QualitativeIndicatorListService } from './qualitativeIndicatorList.service';
import {QualitativeIndicatorDomain, QualitativeIndicatorDomainEventTypes} from '../qualitativeIndicator.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { SrQICCodes } from 'src/sm_client/app/common/dataservice/domain/SrQICCodes.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'qualitative-indicator-list',
	templateUrl: './qualitativeIndicatorList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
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
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("qualitativeIndicatorList", angularDataService, navigationService, qualitativeIndicatorDomain, tipSharedService);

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

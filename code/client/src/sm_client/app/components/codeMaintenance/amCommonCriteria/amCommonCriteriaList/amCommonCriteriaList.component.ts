// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmCommonCriteriaListService } from './amCommonCriteriaList.service';
import {AmCommonCriteriaDomain, AmCommonCriteriaDomainEventTypes} from '../amCommonCriteria.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { AmCommCrit } from 'src/sm_client/app/common/dataservice/domain/AmCommCrit.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'am-common-criteria-list',
	templateUrl: './amCommonCriteriaList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class AmCommonCriteriaList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    amCommonCriteriaListService: AmCommonCriteriaListService;
    domain: AmCommonCriteriaDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<AmCommCrit> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(amCommonCriteriaListService: AmCommonCriteriaListService, angularDataService: AngularDataService,
        amCommonCriteriaDomain: AmCommonCriteriaDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("amCommonCriteriaList", angularDataService, navigationService, amCommonCriteriaDomain, tipSharedService);

        this.amCommonCriteriaListService = amCommonCriteriaListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AM_COMMON_CRITERIA_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.AM_COMMON_CRITERIA_GRID_GENERIC_NAME;

        this.domain = amCommonCriteriaDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<AmCommCrit, AmCommonCriteriaDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.amCommonCriteriaListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
            
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

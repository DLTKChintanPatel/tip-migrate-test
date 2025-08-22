'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmSpecificCriteriaListService } from './amSpecificCriteriaList.service';
import {AmSpecificCriteriaDomain, AmSpecificCriteriaDomainEventTypes} from '../amSpecificCriteria.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { AmCriteria } from 'src/sm_client/app/common/dataservice/domain/amCriteria.model';
import { AmSpecificCriteriaCommonController } from '../amSpecificCriteriaCommon.controller';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'am-specific-criteria-list',
	templateUrl: './amSpecificCriteriaList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class AmSpecificCriteriaList extends AmSpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    amSpecificCriteriaListService: AmSpecificCriteriaListService;
    domain: AmSpecificCriteriaDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<AmCriteria> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(amSpecificCriteriaListService: AmSpecificCriteriaListService, angularDataService: AngularDataService,
        amSpecificCriteriaDomain: AmSpecificCriteriaDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("amSpecificCriteriaList", angularDataService, navigationService, amSpecificCriteriaDomain, tipSharedService);

        this.amSpecificCriteriaListService = amSpecificCriteriaListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AM_SPECIFIC_CRITERIA_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.AM_SPECIFIC_CRITERIA_LIST_GENERIC_NAME;

        this.domain = amSpecificCriteriaDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<AmCriteria, AmSpecificCriteriaDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.amSpecificCriteriaListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

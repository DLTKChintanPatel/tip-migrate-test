// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiPriorityByPoLineNumberListService } from './riPriorityByPoLineNumberList.service';
import {RiPriorityByPoLineNumberDomain, RiPriorityByPoLineNumberDomainEventTypes} from '../riPriorityByPoLineNumber.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../../baseComponent.controller';
import { RiPriorityWithNamesDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityWithNamesDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'ri-priority-by-po-line-number-list',
	templateUrl: './riPriorityByPoLineNumberList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class RiPriorityByPoLineNumberList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riPriorityByPoLineNumberListService: RiPriorityByPoLineNumberListService;
    domain: RiPriorityByPoLineNumberDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<RiPriorityWithNamesDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(riPriorityByPoLineNumberListService: RiPriorityByPoLineNumberListService, angularDataService: AngularDataService,
        riPriorityByPoLineNumberDomain: RiPriorityByPoLineNumberDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("riPriorityByPoLineNumberList", angularDataService, navigationService, riPriorityByPoLineNumberDomain, tipSharedService);

        this.riPriorityByPoLineNumberListService = riPriorityByPoLineNumberListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_PRIORITY_BY_PO_LINE_NUMBER_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_PRIORITY_BY_PO_LINE_NUMBER_GRID_GENERIC_NAME;

        this.domain = riPriorityByPoLineNumberDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RiPriorityWithNamesDTO, RiPriorityByPoLineNumberDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.riPriorityByPoLineNumberListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

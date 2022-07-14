// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../../common/dataservice/dataService';
import { ContractToLocationRelationListService } from './contractToLocationRelationList.service';
import {ContractToLocationRelationDomain, ContractToLocationRelationDomainEventTypes} from '../contractToLocationRelation.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';

@Component({
	selector: 'contract-to-location-relation-list',
	templateUrl: './contractToLocationRelationList.html'
  })
export class ContractToLocationRelationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    contractToLocationRelationListService: ContractToLocationRelationListService;
    domain: ContractToLocationRelationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(contractToLocationRelationListService: ContractToLocationRelationListService, dataService: DataService,
        contractToLocationRelationDomain: ContractToLocationRelationDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("contractToLocationRelationList", dataService, uiRouter, contractToLocationRelationDomain, tipSharedService);

        this.contractToLocationRelationListService = contractToLocationRelationListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CONTRACT_TO_LOCATION_RELATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CONTRACT_TO_LOCATION_RELATION_GRID_GENERIC_NAME;

        this.domain = contractToLocationRelationDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, ContractToLocationRelationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.contractToLocationRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

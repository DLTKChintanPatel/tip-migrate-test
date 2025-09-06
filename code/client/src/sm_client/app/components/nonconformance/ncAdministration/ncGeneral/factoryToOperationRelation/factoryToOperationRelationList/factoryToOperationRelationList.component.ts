'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FactoryToOperationRelationListService } from './factoryToOperationRelationList.service';
import {FactoryToOperationRelationDomain, FactoryToOperationRelationDomainEventTypes} from '../factoryToOperationRelation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import { NcGeneralFactoryDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralFactoryDataDTO.model';
@Component({
	selector: 'factory-to-operation-relation-list',
	templateUrl: './factoryToOperationRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceListComponent],
    
  })
export class FactoryToOperationRelationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    factoryToOperationRelationListService: FactoryToOperationRelationListService;
    domain: FactoryToOperationRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcGeneralFactoryDataDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(factoryToOperationRelationListService: FactoryToOperationRelationListService, angularDataService: AngularDataService,
        factoryToOperationRelationDomain: FactoryToOperationRelationDomain, 
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("factoryToOperationRelationList", angularDataService, navigationService, factoryToOperationRelationDomain, tipSharedService, router);

        this.factoryToOperationRelationListService = factoryToOperationRelationListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_OPERATION_RELATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_OPERATION_RELATION_GRID_GENERIC_NAME;

        this.domain = factoryToOperationRelationDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcGeneralFactoryDataDTO, FactoryToOperationRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.factoryToOperationRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

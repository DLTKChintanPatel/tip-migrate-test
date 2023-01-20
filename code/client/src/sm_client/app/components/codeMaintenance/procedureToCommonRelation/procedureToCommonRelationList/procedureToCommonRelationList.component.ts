// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { ProcedureToCommonRelationListService } from './procedureToCommonRelationList.service';
import {ProcedureToCommonRelationDomain, ProcedureToCommonRelationDomainEventTypes} from '../procedureToCommonRelation.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { ProcedureToCommonRelationService } from '../procedureToCommonRelation.service';
import { ProcedureToCommonRelationCommonController } from '../procedureToCommonRelationCommon.controller';
import { GtCommCodeReponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCodeReponseDTO.model';

@Component({
	selector: 'procedure-to-common-relation-list',
	templateUrl: './procedureToCommonRelationList.html'
  })
export class ProcedureToCommonRelationList extends ProcedureToCommonRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    procedureToCommonRelationListService: ProcedureToCommonRelationListService;
    domain: ProcedureToCommonRelationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GtCommCodeReponseDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(procedureToCommonRelationListService: ProcedureToCommonRelationListService, procedureToCommonRelationService: ProcedureToCommonRelationService, dataService: DataService,
        procedureToCommonRelationDomain: ProcedureToCommonRelationDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("procedureToCommonRelationList", procedureToCommonRelationService, dataService, uiRouter, procedureToCommonRelationDomain, tipSharedService);

        this.procedureToCommonRelationListService = procedureToCommonRelationListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_TO_COMMON_REL_PROCEDURE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_TO_COMMON_REL_PROCEDURE_GRID_GENERIC_NAME;

        this.domain = procedureToCommonRelationDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtCommCodeReponseDTO, ProcedureToCommonRelationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.procedureToCommonRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

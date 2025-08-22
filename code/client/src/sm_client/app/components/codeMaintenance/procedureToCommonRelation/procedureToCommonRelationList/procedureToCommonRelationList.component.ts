// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ProcedureToCommonRelationListService } from './procedureToCommonRelationList.service';
import {ProcedureToCommonRelationDomain, ProcedureToCommonRelationDomainEventTypes} from '../procedureToCommonRelation.domain';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { ProcedureToCommonRelationService } from '../procedureToCommonRelation.service';
import { ProcedureToCommonRelationCommonController } from '../procedureToCommonRelationCommon.controller';
import { GtCommCodeReponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCodeReponseDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'procedure-to-common-relation-list',
	templateUrl: './procedureToCommonRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class ProcedureToCommonRelationList extends ProcedureToCommonRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    procedureToCommonRelationListService: ProcedureToCommonRelationListService;
    domain: ProcedureToCommonRelationDomain;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GtCommCodeReponseDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(procedureToCommonRelationListService: ProcedureToCommonRelationListService, procedureToCommonRelationService: ProcedureToCommonRelationService,
        procedureToCommonRelationDomain: ProcedureToCommonRelationDomain, tipSharedService: TipSharedService) {
        super("procedureToCommonRelationList", procedureToCommonRelationService, procedureToCommonRelationDomain, tipSharedService);

        this.procedureToCommonRelationListService = procedureToCommonRelationListService;
        this.domain = procedureToCommonRelationDomain;
    }
    
    ngOnInit(): void {
        super.onInit();        
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_TO_COMMON_REL_PROCEDURE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCEDURE_TO_COMMON_REL_PROCEDURE_GRID_GENERIC_NAME;

    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtCommCodeReponseDTO, ProcedureToCommonRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.procedureToCommonRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

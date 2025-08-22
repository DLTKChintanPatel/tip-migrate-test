// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ProcessToDefectRelationListService } from './processToDefectRelationList.service';
import {ProcessToDefectRelationDomain, ProcessToDefectRelationDomainEventTypes} from '../processToDefectRelation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NcGeneralProcessDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralProcessDataDTO.model';
import { ProcessToDefectRelationCommonController } from '../processToDefectRelationCommon.controller';
import { ProcessToDefectRelationService } from '../processToDefectRelation.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'process-to-defect-relation-list',
	templateUrl: './processToDefectRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class ProcessToDefectRelationList extends ProcessToDefectRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    processToDefectRelationListService: ProcessToDefectRelationListService;
    domain: ProcessToDefectRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcGeneralProcessDataDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(processToDefectRelationListService: ProcessToDefectRelationListService, angularDataService: AngularDataService,
        processToDefectRelationDomain: ProcessToDefectRelationDomain, navigationService: NavigationService, tipSharedService: TipSharedService,
        processToDefectRelationService: ProcessToDefectRelationService, messageDialogBoxService: MessageDialogBoxService) {
        super("processToDefectRelationList", processToDefectRelationService, angularDataService, messageDialogBoxService, 
            navigationService, processToDefectRelationDomain, tipSharedService);

        this.processToDefectRelationListService = processToDefectRelationListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_PROCESS_TO_DEFECT_RELATION_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_PROCESS_TO_DEFECT_RELATION_LIST_GRID_GENERIC_NAME;
        this.domain = processToDefectRelationDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcGeneralProcessDataDTO, ProcessToDefectRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.processToDefectRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ContractToProgramRelationListService } from './contractToProgramRelationList.service';
import {ContractToProgramRelationDomain, ContractToProgramRelationDomainEventTypes} from '../contractToProgramRelation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import {GenericCodeMaintenanceListComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import BaseComponentController from "../../../../../baseComponent.controller";
import {GenericCodeMaintenanceUtils} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {CodeMaintenanceGridInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NcGeneralContractDataDTO } from 'src/sm_client/app/common/dataservice/dto/NcGeneralContractDataDTO.model';
import { ContractToLocationRelationCommonController } from '../../contractToLocationRelation/contractToLocationRelationCommon.controller';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { ContractToProgramRelationCommonController } from '../contractToProgramRelationCommon.controller';
import { ContractToProgramRelationService } from '../contractToProgramRelation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'contract-to-program-relation-list',
	templateUrl: './contractToProgramRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class ContractToProgramRelationList extends ContractToProgramRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    contractToProgramRelationListService: ContractToProgramRelationListService;
    domain: ContractToProgramRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcGeneralContractDataDTO> = {};
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(contractToProgramRelationListService: ContractToProgramRelationListService, angularDataService: AngularDataService,
        contractToProgramRelationDomain: ContractToProgramRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, contractToProgramRelationService: ContractToProgramRelationService) {
        super("contractToProgramRelationList", contractToProgramRelationService, angularDataService, messageDialogBoxService, navigationService, contractToProgramRelationDomain, tipSharedService);

        this.contractToProgramRelationListService = contractToProgramRelationListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CONTRACT_TO_PROGRAM_RELATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CONTRACT_TO_PROGRAM_RELATION_GRID_GENERIC_NAME;

        this.domain = contractToProgramRelationDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcGeneralContractDataDTO, ContractToProgramRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.contractToProgramRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ContractToLocationRelationListService } from './contractToLocationRelationList.service';
import {ContractToLocationRelationDomain, ContractToLocationRelationDomainEventTypes} from '../contractToLocationRelation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { ContractToLocationRelationCommonController } from '../contractToLocationRelationCommon.controller';
import { NcGeneralContractDataDTO } from 'src/sm_client/app/common/dataservice/dto/NcGeneralContractDataDTO.model';
import { ContractToLocationRelationService } from '../contractToLocationRelation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'contract-to-location-relation-list',
	templateUrl: './contractToLocationRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class ContractToLocationRelationList extends ContractToLocationRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    contractToLocationRelationListService: ContractToLocationRelationListService;
    domain: ContractToLocationRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcGeneralContractDataDTO> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(contractToLocationRelationListService: ContractToLocationRelationListService, angularDataService: AngularDataService,
        contractToLocationRelationDomain: ContractToLocationRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, contractToLocationRelationService: ContractToLocationRelationService) {
        super("contractToLocationRelationList", contractToLocationRelationService, angularDataService, messageDialogBoxService,
            navigationService, contractToLocationRelationDomain, tipSharedService);

        this.contractToLocationRelationListService = contractToLocationRelationListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CONTRACT_TO_LOCATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CONTRACT_TO_LOCATION_GRID_GENERIC_NAME;
        this.domain = contractToLocationRelationDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcGeneralContractDataDTO, ContractToLocationRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.contractToLocationRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

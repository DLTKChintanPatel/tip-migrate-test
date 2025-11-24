'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ContractToLocationRelationQueryService } from './contractToLocationRelationQuery.service';
import {ContractToLocationRelationDomain} from '../contractToLocationRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../../../../../components/common/enums-angular';
import { ContractToLocationRelationCommonController } from '../contractToLocationRelationCommon.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ContractListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/contractListRequestDTO.model';
import * as lodash from 'lodash';
import { ContractFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component'; 
import { ContractToLocationRelationService } from '../contractToLocationRelation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
	selector: 'contract-to-location-relation-query',
	templateUrl: './contractToLocationRelationQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        ContractFindFormComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
    ]
})
export class ContractToLocationRelationQuery extends ContractToLocationRelationCommonController implements OnInit, OnDestroy {
    contractToLocationRelationQueryService: ContractToLocationRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ContractToLocationRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ContractFindFormComponent) contractFindFormComponent: ContractFindFormComponent;

    constructor(contractToLocationRelationQueryService: ContractToLocationRelationQueryService, angularDataService: AngularDataService, 
        contractToLocationRelationDomain: ContractToLocationRelationDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService: NavigationService, tipSharedService: TipSharedService, contractToLocationRelationService: ContractToLocationRelationService, router: Router) {
        super("contractToLocationRelationQuery", contractToLocationRelationService, angularDataService, messageDialogBoxService, 
            navigationService, contractToLocationRelationDomain, tipSharedService, router);
        this.contractToLocationRelationQueryService = contractToLocationRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = contractToLocationRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryContract() {
        let params : ContractListRequestDTO = {
            contract:     this.domain.queryData.contract,
            businessUnit: this.userData.businessUnit,
            queryLbu:     this.domain.queryData.usingChildren
        }

        this.contractToLocationRelationQueryService.getContractList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'contractList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openContractFindForm() {
        this.contractFindFormComponent.showFindForm();
    }

    contractFindFormOkClicked(rows) {
        this.domain.queryData.contract = rows[0].contract;
    }
}

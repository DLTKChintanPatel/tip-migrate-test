// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ContractToProgramRelationQueryService } from './contractToProgramRelationQuery.service';
import {ContractToProgramRelationDomain} from '../contractToProgramRelation.domain';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import {GenericCodeMaintenanceQueryComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {CODE_MAINTENANCE_TABS} from "src/sm_client/app/components/common/enums-angular";
import { ContractFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import * as lodash from 'lodash';
// TODO: Fix hlog import - import $log from "hlog";
import { ContractListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/contractListRequestDTO.model';
import { ContractToProgramRelationCommonController } from '../contractToProgramRelationCommon.controller';
import { ContractToProgramRelationService } from '../contractToProgramRelation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'contract-to-program-relation-query',
	templateUrl: './contractToProgramRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ],
    
  })
export class ContractToProgramRelationQuery extends ContractToProgramRelationCommonController implements OnInit, OnDestroy {
    contractToProgramRelationQueryService: ContractToProgramRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ContractToProgramRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ContractFindFormComponent) contractFindFormComponent: ContractFindFormComponent;

    constructor(contractToProgramRelationQueryService: ContractToProgramRelationQueryService, angularDataService: AngularDataService,
        contractToProgramRelationDomain: ContractToProgramRelationDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService: NavigationService, tipSharedService: TipSharedService, contractToProgramRelationService: ContractToProgramRelationService) {
        super("contractToProgramRelationQuery", contractToProgramRelationService, angularDataService, messageDialogBoxService, navigationService, contractToProgramRelationDomain, tipSharedService);

        this.contractToProgramRelationQueryService = contractToProgramRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = contractToProgramRelationDomain;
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

    queryData(){
        let params: ContractListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "contract":     this.domain.queryData.contract ? lodash.toUpper(this.domain.queryData.contract) : "",
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.contractToProgramRelationQueryService.getContractList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('ContractList: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let contractList = lodash.get(data, 'contractList', []);
                    this.domain.originalGridData = contractList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openFindForm() {
        this.contractFindFormComponent.showFindForm();
    }

    findFormOkClicked(rows) {
        this.domain.queryData.contract = rows[0].contract;
    }

}

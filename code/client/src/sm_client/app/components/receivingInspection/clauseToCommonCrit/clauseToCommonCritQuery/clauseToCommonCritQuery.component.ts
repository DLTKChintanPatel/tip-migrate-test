// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ClauseToCommonCritQueryService } from './clauseToCommonCritQuery.service';
import {ClauseToCommonCritDomain} from '../clauseToCommonCrit.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ClauseCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/clauseCodeListRequestDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'clause-to-common-crit-query',
	templateUrl: './clauseToCommonCritQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class ClauseToCommonCritQuery extends BaseComponentController implements OnInit, OnDestroy {
    clauseToCommonCritQueryService: ClauseToCommonCritQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ClauseToCommonCritDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    uiRouter: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(clauseToCommonCritQueryService: ClauseToCommonCritQueryService, 
        clauseToCommonCritDomain: ClauseToCommonCritDomain, tipSharedService: TipSharedService) {
        super("clauseToCommonCritQuery", tipSharedService.angularDataService, tipSharedService.navigationService, clauseToCommonCritDomain, tipSharedService);
        
        this.clauseToCommonCritQueryService = clauseToCommonCritQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = clauseToCommonCritDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        let params : ClauseCodeListRequestDTO = {
            "clauseDesc":             this.domain.queryData.clauseDesc,
            "clauseCode":             this.domain.queryData.clauseCode ? this.domain.queryData.clauseCode.toUpperCase() : this.domain.queryData.clauseCode,
            "RStatus":                this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":           this.userData.businessUnit,
            "queryLbu":               this.domain.queryData.usingChildren
        };
        this.clauseToCommonCritQueryService.listClauseCodes(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.clauseCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

}

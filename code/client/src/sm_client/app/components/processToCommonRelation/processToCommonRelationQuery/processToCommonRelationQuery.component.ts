// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ProcessToCommonRelationQueryService } from './processToCommonRelationQuery.service';
import {ProcessToCommonRelationDomain} from '../processToCommonRelation.domain';
import { GetProcessCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getProcessCodesRequestDTO.model';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'process-to-common-relation-query',
	templateUrl: './processToCommonRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class ProcessToCommonRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    processToCommonRelationQueryService: ProcessToCommonRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProcessToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(processToCommonRelationQueryService: ProcessToCommonRelationQueryService, 
        processToCommonRelationDomain: ProcessToCommonRelationDomain, tipSharedService: TipSharedService) {
        super("processToCommonRelationQuery", tipSharedService.angularDataService, tipSharedService.navigationService, processToCommonRelationDomain, tipSharedService);
        
        this.processToCommonRelationQueryService = processToCommonRelationQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = processToCommonRelationDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryProcessCodeList() {
        let params: GetProcessCodesRequestDTO = {
            "processCode":  this.domain.queryData.process ? this.domain.queryData.process.toUpperCase() : "",
            "description":  this.domain.queryData.processDesc,
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        }
        this.processToCommonRelationQueryService.findProcessCodeList(params).subscribe(data => {
            if(data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = lodash.get(data, 'processCodeList', []);
                this.domain.currentRecordIndex  = 0;
                this.domain.currentSelectedRecord = null;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        })
    
    }

}

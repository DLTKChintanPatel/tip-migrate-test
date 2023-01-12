// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { ProcessToCommonRelationQueryService } from './processToCommonRelationQuery.service';
import {ProcessToCommonRelationDomain} from '../processToCommonRelation.domain';
import { GetProcessCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getProcessCodesRequestDTO.model';
import lodash from 'lodash';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from '../../common/enums-angular';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';

@Component({
	selector: 'process-to-common-relation-query',
	templateUrl: './processToCommonRelationQuery.html'
  })
export class ProcessToCommonRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    processToCommonRelationQueryService: ProcessToCommonRelationQueryService;
    dataService: DataService;
    vari: any[];
    domain: ProcessToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(processToCommonRelationQueryService: ProcessToCommonRelationQueryService, dataService: DataService, 
        processToCommonRelationDomain: ProcessToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("processToCommonRelationQuery", dataService, uiRouter, processToCommonRelationDomain, tipSharedService);
        
        this.processToCommonRelationQueryService = processToCommonRelationQueryService;
        this.dataService = dataService;
        this.domain = processToCommonRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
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

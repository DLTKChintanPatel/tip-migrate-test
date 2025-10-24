'use strict';
import { Component, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';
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
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'process-to-common-relation-query',
	templateUrl: './processToCommonRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
    })
export class ProcessToCommonRelationQuery extends BaseComponentController {
    processToCommonRelationQueryService: ProcessToCommonRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProcessToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(processToCommonRelationQueryService: ProcessToCommonRelationQueryService, 
        processToCommonRelationDomain: ProcessToCommonRelationDomain, tipSharedService: TipSharedService,
        messageDialogBoxService: MessageDialogBoxService, protected router: Router) {
        super("processToCommonRelationQuery", tipSharedService.angularDataService, tipSharedService.navigationService, processToCommonRelationDomain, tipSharedService, router);
        
        this.processToCommonRelationQueryService = processToCommonRelationQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = processToCommonRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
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

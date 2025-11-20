'use strict';
import { Component, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CapabilityCodeQueryService } from './capabilityCodeQuery.service';
import {CapabilityCodeDomain} from '../capabilityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CapabilityCodesListRequestDTO } from "src/sm_client/app/common/dataservice/dto/capabilityCodesListRequestDTO.model";
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'capability-code-query',
	templateUrl: './capabilityCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class CapabilityCodeQuery extends BaseComponentController {
    capabilityCodeQueryService: CapabilityCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CapabilityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(capabilityCodeQueryService: CapabilityCodeQueryService, angularDataService: AngularDataService, 
        capabilityCodeDomain: CapabilityCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("capabilityCodeQuery", angularDataService, navigationService, capabilityCodeDomain, tipSharedService, router);
        
        this.capabilityCodeQueryService = capabilityCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = capabilityCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: CapabilityCodesListRequestDTO = {
            "statusCode":   this.domain.queryData.statusCode,
            "statusDesc":   this.domain.queryData.statusDesc,
            "rStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.capabilityCodeQueryService.getCapabilityCodeList(params).subscribe( data => {
            if(data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.capabilityCodes || [];
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = null;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }
}

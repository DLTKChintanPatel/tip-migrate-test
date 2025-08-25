// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CapabilityCodeQueryService } from './capabilityCodeQuery.service';
import {CapabilityCodeDomain} from '../capabilityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CapabilityCodesListRequestDTO } from "src/sm_client/app/common/dataservice/dto/capabilityCodesListRequestDTO.model";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'capability-code-query',
	templateUrl: './capabilityCodeQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent]
        TipCodeMaintenanceQueryButtonRowComponent,  })
export class CapabilityCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    capabilityCodeQueryService: CapabilityCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CapabilityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(capabilityCodeQueryService: CapabilityCodeQueryService, angularDataService: AngularDataService, 
        capabilityCodeDomain: CapabilityCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("capabilityCodeQuery", angularDataService, navigationService, capabilityCodeDomain, tipSharedService);
        
        this.capabilityCodeQueryService = capabilityCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = capabilityCodeDomain;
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
        let params : CapabilityCodesListRequestDTO = {
            "statusCode":   this.domain.queryData.statusCode,
            "statusDesc":   this.domain.queryData.statusDesc,
            "rStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.capabilityCodeQueryService.getCapabilityCodeList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.capabilityCodes;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

}

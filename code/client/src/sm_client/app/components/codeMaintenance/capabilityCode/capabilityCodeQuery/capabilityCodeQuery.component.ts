// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { CapabilityCodeQueryService } from './capabilityCodeQuery.service';
import {CapabilityCodeDomain} from '../capabilityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CapabilityCodesListRequestDTO } from "../../../../common/dataservice/dto/capabilityCodesListRequestDTO.model";

@Component({
	selector: 'capability-code-query',
	templateUrl: './capabilityCodeQuery.html'
  })
export class CapabilityCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    capabilityCodeQueryService: CapabilityCodeQueryService;
    dataService: DataService;
    vari: any[];
    domain: CapabilityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(capabilityCodeQueryService: CapabilityCodeQueryService, dataService: DataService, 
        capabilityCodeDomain: CapabilityCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("capabilityCodeQuery", dataService, uiRouter, capabilityCodeDomain, tipSharedService);
        
        this.capabilityCodeQueryService = capabilityCodeQueryService;
        this.dataService = dataService;
        this.domain = capabilityCodeDomain;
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

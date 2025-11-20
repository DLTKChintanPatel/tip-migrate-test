'use strict';
import { Component, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FailureModeQueryService } from './failureModeQuery.service';
import {FailureModeDomain} from '../failureMode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import {FailureModeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/failureModeListRequestDTO.model";
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'failure-mode-query',
	templateUrl: './failureModeQuery.html',
    standalone: true,
    imports: [CommonModule, FormsModule, GenericCodeMaintenanceComponent, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
})
export class FailureModeQuery extends BaseComponentController {
    failureModeQueryService: FailureModeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FailureModeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(failureModeQueryService: FailureModeQueryService, angularDataService: AngularDataService, 
        failureModeDomain: FailureModeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("failureModeQuery", angularDataService, navigationService, failureModeDomain, tipSharedService, router);
        
        this.failureModeQueryService = failureModeQueryService;
        this.angularDataService = angularDataService;
        this.domain = failureModeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.failureMode) {
            this.angularDataService.addMRUEntry('failureModeMRU', this.domain.queryData.failureMode);
        }
        let params = {
            "failureMode":  this.domain.queryData.failureMode,
            "rStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.failureModeQueryService.getFailureModeList( params )
            .subscribe( data => {
                if ( data?.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.queryData.activeQuery = this.domain.queryData.active;
                    this.domain.originalGridData = data?.failureModeList;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }


}

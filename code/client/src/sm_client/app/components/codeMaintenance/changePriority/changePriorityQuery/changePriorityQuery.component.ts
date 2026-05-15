'use strict';
import { Component, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { ChangePriorityQueryService } from './changePriorityQuery.service';
import {ChangePriorityDomain} from '../changePriority.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {ChangePriorityListRequestDTO} from "src/sm_client/app/common/dataservice/dto/changePriorityListRequestDTO.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'change-priority-query',
	templateUrl: './changePriorityQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule, 
        GenericCodeMaintenanceQueryComponent, 
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class ChangePriorityQuery extends BaseComponentController {
    changePriorityQueryService: ChangePriorityQueryService;
    angularDataService: AngularDataService;
    domain: ChangePriorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(changePriorityQueryService: ChangePriorityQueryService, angularDataService: AngularDataService, 
        changePriorityDomain: ChangePriorityDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("changePriorityQuery", angularDataService, navigationService, changePriorityDomain, tipSharedService, router);
        
        this.changePriorityQueryService = changePriorityQueryService;
        this.angularDataService = angularDataService;
        this.domain = changePriorityDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    queryData() {
        let params: ChangePriorityListRequestDTO = {
            changePriority: this.domain.queryData.changePriority,
            changePriorityDesc: this.domain.queryData.changePriorityDesc,
            rStatus: this.domain.queryData.active ? 'A' : 'I',
            businessUnit: this.userData.businessUnit,
            queryLbu: this.domain.queryData.usingChildren
        };

        this.changePriorityQueryService.getChangePriorityList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.changePriorityRecordList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}

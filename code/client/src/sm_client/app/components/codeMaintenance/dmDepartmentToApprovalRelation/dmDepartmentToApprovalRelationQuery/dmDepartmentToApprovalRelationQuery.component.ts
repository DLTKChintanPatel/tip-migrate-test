'use strict';
import { Component, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DmDepartmentToApprovalRelationQueryService } from './dmDepartmentToApprovalRelationQuery.service';
import {DmDepartmentToApprovalRelationDomain} from '../dmDepartmentToApprovalRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GDepartmentsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDepartmentsRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
	selector: 'dm-department-to-approval-relation-query',
	templateUrl: './dmDepartmentToApprovalRelationQuery.html',
    standalone: true,
    imports: [CommonModule, GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent, TipInfoDrilldownComponent, TipAttributeDirectivesModule]
})
export class DmDepartmentToApprovalRelationQuery extends BaseComponentController {
    dmDepartmentToApprovalRelationQueryService: DmDepartmentToApprovalRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DmDepartmentToApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(dmDepartmentToApprovalRelationQueryService: DmDepartmentToApprovalRelationQueryService, 
        dmDepartmentToApprovalRelationDomain: DmDepartmentToApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dmDepartmentToApprovalRelationQuery", tipSharedService.angularDataService, navigationService, dmDepartmentToApprovalRelationDomain, tipSharedService, router);
        
        this.dmDepartmentToApprovalRelationQueryService = dmDepartmentToApprovalRelationQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = dmDepartmentToApprovalRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: GDepartmentsRequestDTO = {
            "deptNumber":   this.domain.queryData.deptNumber,
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };

        this.dmDepartmentToApprovalRelationQueryService.getGDepartmentsQueryList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gdepartmentsList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}

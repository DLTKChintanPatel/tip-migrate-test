// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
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
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'dm-department-to-approval-relation-query',
	templateUrl: './dmDepartmentToApprovalRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class DmDepartmentToApprovalRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    dmDepartmentToApprovalRelationQueryService: DmDepartmentToApprovalRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DmDepartmentToApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(dmDepartmentToApprovalRelationQueryService: DmDepartmentToApprovalRelationQueryService, 
        dmDepartmentToApprovalRelationDomain: DmDepartmentToApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("dmDepartmentToApprovalRelationQuery", tipSharedService.angularDataService, navigationService, dmDepartmentToApprovalRelationDomain, tipSharedService);
        
        this.dmDepartmentToApprovalRelationQueryService = dmDepartmentToApprovalRelationQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = dmDepartmentToApprovalRelationDomain;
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
        let params : GDepartmentsRequestDTO = {
            "deptNumber":   this.domain.queryData.deptNumber,
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.dmDepartmentToApprovalRelationQueryService.getGDepartmentsQueryList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalRelationData = [];
                    this.domain.originalGridData = data.gdepartmentsList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
        });
    }

}

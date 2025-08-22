'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CaTaskPlanTemplateQueryService } from './caTaskPlanTemplateQuery.service';
import {CaTaskPlanTemplateDomain} from '../caTaskPlanTemplate.domain';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CaTemplateNameListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTemplateNameListRequestDTO.model';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'ca-task-plan-template-query',
	templateUrl: './caTaskPlanTemplateQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ],
    
  })
export class CaTaskPlanTemplateQuery extends BaseComponentController implements OnInit, OnDestroy {
    caTaskPlanTemplateQueryService: CaTaskPlanTemplateQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CaTaskPlanTemplateDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(caTaskPlanTemplateQueryService: CaTaskPlanTemplateQueryService, angularDataService: AngularDataService, 
        caTaskPlanTemplateDomain: CaTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService : NavigationService, tipSharedService: TipSharedService ) {
        super("caTaskPlanTemplateQuery", angularDataService, navigationService, caTaskPlanTemplateDomain, tipSharedService);
        this.caTaskPlanTemplateQueryService = caTaskPlanTemplateQueryService;
        this.angularDataService = angularDataService;
        this.domain = caTaskPlanTemplateDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getQueryData() {
        let params: CaTemplateNameListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "templateName": this.domain.queryData.templateName,
            "templateDesc": this.domain.queryData.templateDesc,
            "queryLbu":     this.domain.queryData.usingChildren,
        };
        this.caTaskPlanTemplateQueryService.getCaTemplateNameList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.templateNameList.forEach(item => {
                        item.dateModified = dateToFrmtDate(frmtDateToDate(item.dateModified));
                    });
                    this.domain.originalGridData = lodash.get(data, 'templateNameList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}

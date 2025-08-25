'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NcTaskPlanTemplateQueryService } from './ncTaskPlanTemplateQuery.service';
import {NcTaskPlanTemplateDomain} from '../ncTaskPlanTemplate.domain';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { TemplateNameListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/templateNameListRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'nc-task-plan-template-query',
	templateUrl: './ncTaskPlanTemplateQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent],
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    
  })
export class NcTaskPlanTemplateQuery extends BaseComponentController implements OnInit, OnDestroy {
    ncTaskPlanTemplateQueryService: NcTaskPlanTemplateQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcTaskPlanTemplateDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(ncTaskPlanTemplateQueryService: NcTaskPlanTemplateQueryService, angularDataService: AngularDataService, 
        ncTaskPlanTemplateDomain: NcTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService: NavigationService, tipSharedService: TipSharedService ) {
        super("ncTaskPlanTemplateQuery", angularDataService, navigationService, ncTaskPlanTemplateDomain, tipSharedService);
        this.ncTaskPlanTemplateQueryService = ncTaskPlanTemplateQueryService;
        this.angularDataService = angularDataService;
        this.domain = ncTaskPlanTemplateDomain;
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
        let params: TemplateNameListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "templateName": this.domain.queryData.templateName,
            "templateDesc": this.domain.queryData.templateDesc,
            "queryLbu":     this.domain.queryData.usingChildren,
        };
        this.ncTaskPlanTemplateQueryService.getTemplateNameList(params)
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

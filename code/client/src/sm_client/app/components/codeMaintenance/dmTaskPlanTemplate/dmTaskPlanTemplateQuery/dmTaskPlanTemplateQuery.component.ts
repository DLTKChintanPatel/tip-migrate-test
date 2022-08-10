'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { DmTaskPlanTemplateQueryService } from './dmTaskPlanTemplateQuery.service';
import {DmTaskPlanTemplateDomain} from '../dmTaskPlanTemplate.domain';
import lodash from 'lodash';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { prepareCheckboxParams, triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GTaskPlanTemplateUpperRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateUpperRequestDTO.model';

@Component({
	selector: 'dm-task-plan-template-query',
	templateUrl: './dmTaskPlanTemplateQuery.html'
  })
export class DmTaskPlanTemplateQuery extends BaseComponentController implements OnInit, OnDestroy {
    dmTaskPlanTemplateQueryService: DmTaskPlanTemplateQueryService;
    dataService: DataService;
    vari: any[];
    domain: DmTaskPlanTemplateDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(dmTaskPlanTemplateQueryService: DmTaskPlanTemplateQueryService, dataService: DataService, 
        dmTaskPlanTemplateDomain: DmTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, tipSharedService: TipSharedService ) {
        super("dmTaskPlanTemplateQuery", dataService, uiRouter, dmTaskPlanTemplateDomain, tipSharedService);
        this.dmTaskPlanTemplateQueryService = dmTaskPlanTemplateQueryService;
        this.dataService = dataService;
        this.domain = dmTaskPlanTemplateDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getQueryData() {
        let params: GTaskPlanTemplateUpperRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rstatus":      this.domain.queryData.active ? 'A' : 'I',
            "templateName": this.domain.queryData.templateName,
            "templateDesc": this.domain.queryData.templateDesc,
            "appliesToDM":  prepareCheckboxParams(this.domain.queryData, 'appliesToDM'),
            "appliesToAPQ": prepareCheckboxParams(this.domain.queryData, 'appliesToAPQ'),
            "appliesToCM":  prepareCheckboxParams(this.domain.queryData, 'appliesToCM'),
            "queryLbu":     this.domain.queryData.usingChildren,
        };
        this.dmTaskPlanTemplateQueryService.getGTaskPlanTemplateUpperList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'gtaskPlanTemplateUpper', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}

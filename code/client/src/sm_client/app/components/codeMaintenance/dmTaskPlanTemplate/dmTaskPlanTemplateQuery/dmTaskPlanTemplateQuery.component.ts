'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { DmTaskPlanTemplateQueryService } from './dmTaskPlanTemplateQuery.service';
import {DmTaskPlanTemplateDomain} from '../dmTaskPlanTemplate.domain';
import lodash from 'lodash';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from '../../../common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
import { prepareCheckboxParams, triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils';
import { GTaskPlanTemplateUpperRequestDTO } from '../../../../common/dataservice/dto/gTaskPlanTemplateUpperRequestDTO.model';

@Component({
	selector: 'dm-task-plan-template-query',
	templateUrl: './dmTaskPlanTemplateQuery.html',
    standalone: false
})
export class DmTaskPlanTemplateQuery extends BaseComponentController implements OnInit, OnDestroy {
    dmTaskPlanTemplateQueryService: DmTaskPlanTemplateQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DmTaskPlanTemplateDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(dmTaskPlanTemplateQueryService: DmTaskPlanTemplateQueryService, angularDataService: AngularDataService, 
        dmTaskPlanTemplateDomain: DmTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, tipSharedService: TipSharedService ) {
        super("dmTaskPlanTemplateQuery", angularDataService, uiRouter, dmTaskPlanTemplateDomain, tipSharedService);
        this.dmTaskPlanTemplateQueryService = dmTaskPlanTemplateQueryService;
        this.angularDataService = angularDataService;
        this.domain = dmTaskPlanTemplateDomain;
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

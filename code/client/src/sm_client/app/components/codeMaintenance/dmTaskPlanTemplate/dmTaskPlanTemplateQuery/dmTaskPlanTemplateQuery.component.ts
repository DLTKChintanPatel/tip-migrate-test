'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DmTaskPlanTemplateQueryService } from './dmTaskPlanTemplateQuery.service';
import {DmTaskPlanTemplateDomain} from '../dmTaskPlanTemplate.domain';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { prepareCheckboxParams, triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GTaskPlanTemplateUpperRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateUpperRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
@Component({
	selector: 'dm-task-plan-template-query',
	templateUrl: './dmTaskPlanTemplateQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent
  ]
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
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router ) {
        super("dmTaskPlanTemplateQuery", angularDataService, navigationService, dmTaskPlanTemplateDomain, tipSharedService, router);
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
            "rstatus":      this.domain.userData.active ? 'A' : 'I',
            "templateName": this.domain.userData.templateName,
            "templateDesc": this.domain.userData.templateDesc,
            "appliesToDM":  prepareCheckboxParams(this.domain.userData, 'appliesToDM'),
            "appliesToAPQ": prepareCheckboxParams(this.domain.userData, 'appliesToAPQ'),
            "appliesToCM":  prepareCheckboxParams(this.domain.userData, 'appliesToCM'),
            "queryLbu":     this.domain.userData.usingChildren,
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

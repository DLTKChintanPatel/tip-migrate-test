'use strict';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, OnDestroy, ViewChild, signal} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { CaTaskPlanTemplateQueryService } from './caTaskPlanTemplateQuery.service';
import {CaTaskPlanTemplateDomain} from '../caTaskPlanTemplate.domain';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CaTemplateNameListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTemplateNameListRequestDTO.model';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'ca-task-plan-template-query',
	templateUrl: './caTaskPlanTemplateQuery.html',
    standalone: true,
    imports: [
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CaTaskPlanTemplateQuery extends BaseComponentController implements OnInit, OnDestroy {
    caTaskPlanTemplateQueryService: CaTaskPlanTemplateQueryService;
    angularDataService: AngularDataService;
    vari = signal<any[]>([]);
    domain = signal<CaTaskPlanTemplateDomain>(null);
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(caTaskPlanTemplateQueryService: CaTaskPlanTemplateQueryService, angularDataService: AngularDataService,
        caTaskPlanTemplateDomain: CaTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router, private cdr: ChangeDetectorRef ) {
        super("caTaskPlanTemplateQuery", angularDataService, navigationService, caTaskPlanTemplateDomain, tipSharedService, router);
        this.caTaskPlanTemplateQueryService = caTaskPlanTemplateQueryService;
        this.angularDataService = angularDataService;
        this.domain.set(caTaskPlanTemplateDomain);
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari.set(this.angularDataService.languageObject);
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
            "templateName": this.domain().queryData.templateName,
            "templateDesc": this.domain().queryData.templateDesc,
            "queryLbu":     this.domain().queryData.usingChildren,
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
                    this.domain().originalGridData = lodash.get(data, 'templateNameList', []);
                    this.domain().currentRecordIndex = 0;
                    this.domain().currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    this.cdr.markForCheck();
                }
            });
    }

    onQueryDataChange(property: string, event: any): void {
        this.domain().queryData[property] = event;
        this.cdr.markForCheck();
    }
}

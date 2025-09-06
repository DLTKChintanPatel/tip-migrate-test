'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ProcessToDefectRelationQueryService } from './processToDefectRelationQuery.service';
import {ProcessToDefectRelationDomain} from '../processToDefectRelation.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { ProcessListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processListRequestDTO.model';
import { ProcessToDefectRelationService } from '../processToDefectRelation.service';
import { ProcessToDefectRelationCommonController } from '../processToDefectRelationCommon.controller';
import { ProcessFindFormComponent, ProcessFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'process-to-defect-relation-query',
	templateUrl: './processToDefectRelationQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        ProcessFindFormComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
  })
export class ProcessToDefectRelationQuery extends ProcessToDefectRelationCommonController implements OnInit, OnDestroy {
    processToDefectRelationQueryService: ProcessToDefectRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProcessToDefectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(ProcessFindFormComponent) processFindFormComponent: ProcessFindFormComponent;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(processToDefectRelationQueryService: ProcessToDefectRelationQueryService, angularDataService: AngularDataService, 
        processToDefectRelationDomain: ProcessToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService: NavigationService, tipSharedService: TipSharedService, processToDefectRelationService: ProcessToDefectRelationService, router: Router) {
        super("processToDefectRelationQuery", processToDefectRelationService, angularDataService, messageDialogBoxService, 
            navigationService, processToDefectRelationDomain, tipSharedService, router);
        this.processToDefectRelationQueryService = processToDefectRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = processToDefectRelationDomain;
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

    queryProcessList() {
        let params: ProcessListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "processCode":  lodash.toUpper(this.domain.userData.processCode),
            "processDesc":  this.domain.userData.processDesc,
            "queryLbu":     this.domain.userData.usingChildren
        };
        this.processToDefectRelationQueryService.getProcessList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('ProcessList: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'processList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openProcessCodeFindForm() {
        this.processFindFormComponent.showFindForm(false);
    }

    processCodeFindFormOkClicked(rows: ProcessFindFormEvent) {
        this.domain.userData.processCode = rows[0].processCode;
    }
}

'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { MdTaskCodeQueryService } from './mdTaskCodeQuery.service';
import {MdTaskCodeDomain} from '../mdTaskCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils';
import { GTaskCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/gTaskCodeReqeustDTO.model";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
	selector: 'md-task-code-query',
	templateUrl: './mdTaskCodeQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipAttributeDirectivesModule
  ]
  })
export class MdTaskCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    mdTaskCodeQueryService: MdTaskCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: MdTaskCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(mdTaskCodeQueryService: MdTaskCodeQueryService, angularDataService: AngularDataService, 
        mdTaskCodeDomain: MdTaskCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("mdTaskCodeQuery", angularDataService, navigationService, mdTaskCodeDomain, tipSharedService, router);
        
        this.mdTaskCodeQueryService = mdTaskCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = mdTaskCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        if (this.navigationService.getCurrentParams().module) {
            this.domain.fromModule = this.navigationService.getCurrentParams().module;
        }
        this.domain.setDefaultFieldValues();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : GTaskCodeRequestDTO = {
            taskCode:                 this.domain.queryData.taskCode,
            taskDesc:                 this.domain.queryData.taskDesc,
            appliesToDM:              this.domain.queryData.appliesToDM ? this.domain.queryData.appliesToDM === true ? "T" : "F" : this.domain.queryData.appliesToDM === false ? "F" : undefined,
            rstatus:                  this.domain.queryData.active == true ? "A" : "I",
            businessUnit:             this.userData.businessUnit,
            taskPlanCompletion:       this.domain.queryData.exportType,
            appliesToAPQ:             this.domain.queryData.appliesToAPQ ? this.domain.queryData.appliesToAPQ === true ? "T" : "F" : this.domain.queryData.appliesToAPQ === false ? "F" : undefined,
            appliesToCM:              this.domain.queryData.appliesToCM ? this.domain.queryData.appliesToCM === true ? "T" : "F" : this.domain.queryData.appliesToCM === false ? "F" : undefined,
            header:                   this.domain.queryData.header ? this.domain.queryData.header === true ? "T" : "F" : this.domain.queryData.header === false ? "F" : undefined,
            riskAssesmentRequired:    this.domain.queryData.riskAssesmentRequired ? this.domain.queryData.riskAssesmentRequired === true ? "T" : "F" : this.domain.queryData.riskAssesmentRequired === false ? "F" : undefined,
            alwScheduleStatImpactApq: this.domain.queryData.alwScheduleStatImpactApq ? this.domain.queryData.alwScheduleStatImpactApq === true ? "T" : "F" : this.domain.queryData.alwScheduleStatImpactApq === false ? "F" : undefined,
            queryLbu:                 this.domain.queryData.usingChildren,
            taskApprovalRequired:     this.domain.queryData.taskApprovalRequired ? this.domain.queryData.taskApprovalRequired === true ? "T" : "F" : this.domain.queryData.taskApprovalRequired === false ? "F" : undefined,
        };
        this.mdTaskCodeQueryService.getMDTaskCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getTaskCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.dmTaskCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    checkBoxToggled(event: any) : void {
        triStateCheckBoxToggled(event);
    }

}

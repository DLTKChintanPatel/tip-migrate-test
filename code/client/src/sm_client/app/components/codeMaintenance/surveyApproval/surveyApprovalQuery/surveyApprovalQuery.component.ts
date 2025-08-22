// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { SurveyApprovalQueryService } from './surveyApprovalQuery.service';
import {SurveyApprovalDomain} from '../surveyApproval.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {CodeRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'survey-approval-query',
	templateUrl: './surveyApprovalQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class SurveyApprovalQuery extends BaseComponentController implements OnInit, OnDestroy {
    surveyApprovalQueryService: SurveyApprovalQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: SurveyApprovalDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(surveyApprovalQueryService: SurveyApprovalQueryService, angularDataService: AngularDataService, 
        surveyApprovalDomain: SurveyApprovalDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("surveyApprovalQuery", angularDataService, navigationService, surveyApprovalDomain, tipSharedService);
        
        this.surveyApprovalQueryService = surveyApprovalQueryService;
        this.angularDataService = angularDataService;
        this.domain = surveyApprovalDomain;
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
        let params : CodeRequestDTO = {
            "code":         this.domain.queryData.appClass,
            "codeDesc":     this.domain.queryData.appDescription,
            "RStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.surveyApprovalQueryService.getSurveyApprovalClass( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gAppClass;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

}

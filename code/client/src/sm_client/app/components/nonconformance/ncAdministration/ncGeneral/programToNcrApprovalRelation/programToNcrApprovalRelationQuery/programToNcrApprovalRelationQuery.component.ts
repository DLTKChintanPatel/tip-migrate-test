// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import {UIRouter} from '@uirouter/angular';
import { ProgramToNcrApprovalRelationQueryService } from './programToNcrApprovalRelationQuery.service';
import {ProgramToNcrApprovalRelationDomain} from '../programToNcrApprovalRelation.domain';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import angular from 'angular';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { openProgramFindForm } from 'src/sm_client/app/components/common/programFindForm/programFindForm.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ProgramListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programListRequestDTO.model';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';


@Component({
	selector: 'program-to-ncr-approval-relation-query',
	templateUrl: './programToNcrApprovalRelationQuery.html'
  })
export class ProgramToNcrApprovalRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    programToNcrApprovalRelationQueryService: ProgramToNcrApprovalRelationQueryService;
    dataService: DataService;
    vari: any[];
    domain: ProgramToNcrApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    
    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programCodeFindFormInit(element: ProgramFindFormComponent) {
         this.programFindForm.componentSetter(element);
    }
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(programToNcrApprovalRelationQueryService: ProgramToNcrApprovalRelationQueryService, 
            programToNcrApprovalRelationDomain: ProgramToNcrApprovalRelationDomain, tipSharedService: TipSharedService) {
        super("programToNcrApprovalRelationQuery", tipSharedService.dataService, tipSharedService.uiRouter, programToNcrApprovalRelationDomain, tipSharedService);
        
        this.programToNcrApprovalRelationQueryService = programToNcrApprovalRelationQueryService;
        this.dataService = tipSharedService.dataService;
        this.domain = programToNcrApprovalRelationDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        let params : ProgramListRequestDTO = {
            "businessUnit":      this.userData.businessUnit,
            "programCode":       this.domain.queryData.programCode ? this.domain.queryData.programCode.toUpperCase() : "",
            "programDesc":       this.domain.queryData.programDesc ? this.domain.queryData.programDesc : "",
            "useProgramMrbAppr": this.domain.queryData.useProgramMrbAppr == true ? 'T' : (this.domain.queryData.useProgramMrbAppr == false ? 'F' : this.domain.queryData.useProgramMrbAppr),
            "queryLbu":          this.domain.usingChildren
        };
        this.programToNcrApprovalRelationQueryService.getNCProgramList(params)
            .subscribe( data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.programList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    openProgramFindForm () {
        this.programFindForm.loadComponent().then(element => {
            element.showFindForm(null, false);
        });
    }

    programFindFormGridClickOK ( selectedRow : ProgramFindFormEvent ) {
        this.domain.queryData.programCode = selectedRow[0].programCode;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}

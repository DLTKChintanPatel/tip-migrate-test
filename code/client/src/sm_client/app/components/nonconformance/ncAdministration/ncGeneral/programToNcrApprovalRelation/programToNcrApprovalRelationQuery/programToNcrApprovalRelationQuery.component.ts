// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ProgramToNcrApprovalRelationQueryService } from './programToNcrApprovalRelationQuery.service';
import {ProgramToNcrApprovalRelationDomain} from '../programToNcrApprovalRelation.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ProgramListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programListRequestDTO.model';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
@Component({
	selector: 'program-to-ncr-approval-relation-query',
	templateUrl: './programToNcrApprovalRelationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    ProgramFindFormComponent
  ],
    
  })
export class ProgramToNcrApprovalRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    programToNcrApprovalRelationQueryService: ProgramToNcrApprovalRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProgramToNcrApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programCodeFindFormInit(element: ProgramFindFormComponent) {
         this.programFindForm.componentSetter(element);
    }
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(programToNcrApprovalRelationQueryService: ProgramToNcrApprovalRelationQueryService, 
            programToNcrApprovalRelationDomain: ProgramToNcrApprovalRelationDomain, tipSharedService: TipSharedService) {
        super("programToNcrApprovalRelationQuery", tipSharedService.angularDataService, tipSharedService.navigationService, programToNcrApprovalRelationDomain, tipSharedService);
        
        this.programToNcrApprovalRelationQueryService = programToNcrApprovalRelationQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = programToNcrApprovalRelationDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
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
            "queryLbu":          this.domain.queryData.usingChildren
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

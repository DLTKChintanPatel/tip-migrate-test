// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { NavigationService } from '../../../../../services/navigation.service';
import {MassDocReassignmentService} from './massDocReassignment.service';
import {MassDocReassignmentDomain} from './massDocReassignment.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';

@Component({
	selector: 'mass-doc-reassignment',
    templateUrl: './massDocReassignment.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipLoginIdFindFormModule
    ],
    
  })
export class MassDocReassignment extends BaseComponentController implements OnInit, OnDestroy{
    massDocReassignmentService: MassDocReassignmentService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: MassDocReassignmentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild(ReassigneeFindFormComponent) approvalGroupFindForm: ReassigneeFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindForm: LoginIdFindFormComponent;

    constructor(massDocReassignmentService: MassDocReassignmentService, angularDataService: AngularDataService,
        massDocReassignmentDomain: MassDocReassignmentDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("massDocReassignment", angularDataService, navigationService, massDocReassignmentDomain, tipSharedService);

        this.domain = massDocReassignmentDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.massDocReassignmentService = massDocReassignmentService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].MASS_DOC_REASSIGNMENT);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        // Add delete/reactivate logic here

        // Use following methods to remove row from grid and navigation
        this.headerButtonRowComponent.removeFromGrid();
        this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }

    openAssignedToFindForm() {
        this.approvalGroupFindForm.showPersonApprovalFindForm();
    }

    approvalGroupFindFormGridClickOK(data) {
        if (data) {
            this.domain.newAssignedTo = data;
        }
    }

    openLoginIdFindFormModal() {
        this.loginIdFindForm.showFindForm();
    }

    loginIdFindFormGridClickOK(data: FindFormLoginIdDTO[]) {
        if (data && data[0].loginId) {
            if (this.domain.queryData.queryBy == 'AUTHOR') {
                this.domain.newAuthor = data[0].loginId;
            } else if (this.domain.queryData.queryBy == 'SUPERVISOR') {
                this.domain.newSupervisor = data[0].loginId;
            }
        }
    }

    reassignSelectedPrompt() {
        this.domain.dispatchEvent('UPDATE_CALL');
    }

    isMassDocViewOnly() {
        let isViewOnly = false;
        if (!this.isEditAccess() || !this.domain.currentSelectedRecord || this.domain.selectionValidationFail || this.navigationService.getCurrentState().name.includes("massdocreassignmentquery") || this.isSelectedRowsBuMismatchedWithUserBu()) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    isSelectedRowsBuMismatchedWithUserBu() {
      let selectedRecords = []; 
      let dataGrid = this.domain.dataGrid?.getGridInstance();
      if (dataGrid) {
        selectedRecords = dataGrid.getSelectedRowsData();
      }
      if (isNullOrUndefined(selectedRecords) || selectedRecords.length <= 0) {
         return true;
      }

      let hasNonUserBu = selectedRecords.filter(row => this.userData.businessUnit != row.businessUnit);
      return hasNonUserBu.length > 0 ? true : false;
    }

    isEditAccess() : boolean{
        let ret = true
        if(this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType != "E") {
            ret = false;
        } 
        return ret;
    }

    prevRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    nextRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() + 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    firstRecord() {
        this.domain.setCurrentRecordIndex(0);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    lastRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentGridResults().length - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    allowPrev() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults() && this.domain.getCurrentRecordIndex() > 0;
    }

    allowNext() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults()
            && this.domain.getCurrentRecordIndex() < this.domain.getCurrentGridResults().length - 1;
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }
}

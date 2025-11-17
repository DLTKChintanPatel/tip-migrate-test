import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiPriorityByProjectFormViewService } from './riPriorityByProjectFormView.service';
import { RiPriorityByProjectDomain } from '../riPriorityByProject.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { isNullOrUndefinedOrOnlySpaces, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { RiPriorityWithNamesDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityWithNamesDTO.model';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { RiPriorityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityUpdateRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'ri-priority-by-project-form-view',
    templateUrl: './riPriorityByProjectFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipDateFieldModule,
        ProjectFindFormComponent,
        CapitalizeDirective
    ]
})
export class RiPriorityByProjectFormView extends BaseComponentController implements OnInit, OnDestroy {
    riPriorityByProjectFormViewService: RiPriorityByProjectFormViewService;
    angularDataService: AngularDataService;
    domain: RiPriorityByProjectDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newRiPriorityByProjectRecord: any;
    record: RiPriorityWithNamesDTO;
    vari: any[];
    readOnly: boolean;
    projectMRUValues: string[];

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;

    constructor(riPriorityByProjectFormViewService: RiPriorityByProjectFormViewService, angularDataService: AngularDataService,
        riPriorityByProjectDomain: RiPriorityByProjectDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("riPriorityByProjectFormView", angularDataService, navigationService, riPriorityByProjectDomain, tipSharedService, router);

        this.riPriorityByProjectFormViewService = riPriorityByProjectFormViewService;
        this.domain = riPriorityByProjectDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        this.projectMRUValues = this.angularDataService.getMRUList('projectMRU');
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.project && this.domain.newRecord) {
            let warningMessage = this.vari[0]['ENTER_VALID_PROJECT_CODE'] ? this.vari[0]['ENTER_VALID_PROJECT_CODE'] : 'ENTER_VALID_PROJECT_CODE';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    copyAndConvertDataForServer(item) {
        let newItem = lodash.cloneDeep(item);
        newItem.clearDate = dateToFrmtDate(item.clearDateText);
        delete newItem.addedByName;
        delete newItem.editByName;
        return newItem;
    }

    convertDataForUI(item) {
        item.clearDateText = dateToFrmtDateYyyyMmDd(item.clearDate);
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        this.updateMRUs();
        let params: RiPriorityUpdateRequestDTO = {
            "riPriorityRecord": this.copyAndConvertDataForServer(this.record),
            "businessUnit":     this.record.businessUnit,
            "isNew":            this.domain.newRecord
        };
        this.riPriorityByProjectFormViewService.saveOrUpdateRiPriority(params).subscribe(data => {
            if (!isNullOrUndefinedOrOnlySpaces(data.message)) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.riPriorityRecord) {
                this.record = data.riPriorityRecord;
                this.convertDataForUI(this.record);
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                this.domain.clearFlags();
                if (data.priorityChangeList && data.priorityChangeList.length > 0) {
                    let warningMessage = this.vari[0].OPEN_RECEIPTS_AGAINST_NEW_PRIORITY;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PROJECT);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            this.updateRiRecordsPrioritys();
                        }
                    });
                }
            }
        });
      
    }

    updateRiRecordsPrioritys() {
        let params = {
            "riPriorityRecord": this.copyAndConvertDataForServer(this.record),
            "loginId":          this.userData.loginId,
            "businessUnit":     this.userData.businessUnit
        };

        this.riPriorityByProjectFormViewService.updateRiRecordsPriority(params).subscribe(data => {
            if (!isNullOrUndefinedOrOnlySpaces(data.message)) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateMRUs () {
        if (this.record.project) {
            this.angularDataService.addMRUEntry('projectMRU', this.record.project);
        }
    }

    filterBy(record: RiPriorityWithNamesDTO, item: RiPriorityWithNamesDTO) {
        return item.riPriorityPk == record.riPriorityPk;
    }

    openProjectFindForm() {
        if(this.domain.newRecord) {
            this.projectFindFormComponent.showFindForm();
        }
     }
 
     projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.record.project = selectedRows[0].project;
        }
        
     }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || record.businessUnit != this.userData.businessUnit;
    }
}

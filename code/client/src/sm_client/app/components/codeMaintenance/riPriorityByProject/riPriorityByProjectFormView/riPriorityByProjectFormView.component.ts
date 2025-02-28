// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { RiPriorityByProjectFormViewService } from './riPriorityByProjectFormView.service';
import { RiPriorityByProjectDomain } from '../riPriorityByProject.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import lodash from 'lodash';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { RiPriorityWithNamesDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityWithNamesDTO.model';
import { ProjectFindFormComponent } from '../../../common/findFormAngular/projectFindForm/projectFindForm.component';

@Component({
    selector: 'ri-priority-by-project-form-view',
    templateUrl: './riPriorityByProjectFormView.html'
})
export class RiPriorityByProjectFormView extends BaseComponentController implements OnInit, OnDestroy {
    riPriorityByProjectFormViewService: RiPriorityByProjectFormViewService;
    angularDataService: AngularDataService;
    domain: RiPriorityByProjectDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newRiPriorityByProjectRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    projectMRUValues: string[];

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;


    constructor(riPriorityByProjectFormViewService: RiPriorityByProjectFormViewService, angularDataService: AngularDataService,
        riPriorityByProjectDomain: RiPriorityByProjectDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("riPriorityByProjectFormView", angularDataService, uiRouter, riPriorityByProjectDomain, tipSharedService);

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
        
        // Validate date format for Date Priority Ends field
        if (this.record.clearDateText) {
            const dateParts = this.record.clearDateText.split('-');
            if (dateParts.length === 3) {
                const year = parseInt(dateParts[0], 10);
                const currentYear = new Date().getFullYear();
                const minYear = 1900;
                const maxYear = currentYear + 100; // Allow dates up to 100 years in the future
                
                // Check if year is valid (reasonable range)
                if (isNaN(year) || year < minYear || year > maxYear) {
                    let warningMessage = this.vari[0]['INVALID_DATE_YEAR'] ? 
                        this.vari[0]['INVALID_DATE_YEAR'] : 
                        `Invalid year in Date Priority Ends. Year must be between ${minYear} and ${maxYear}.`;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return true;
                }
            }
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
        let params = {
            "riPriorityRecord": this.copyAndConvertDataForServer(this.record),
            "businessUnit":     this.record.businessUnit,
            "isNew":            this.domain.newRecord
        };
        this.riPriorityByProjectFormViewService.saveOrUpdateRiPriority(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
 
     projectFindFormGridClickOK(selectedRows) {
         if (selectedRows != null && selectedRows[0] != null) {
             this.record.project = selectedRows[0].project;
             this.record.queryData.contract = selectedRows[0].contract;
             this.record.queryData.priority = selectedRows[0].priorityRating;
         }
        
     }


    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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

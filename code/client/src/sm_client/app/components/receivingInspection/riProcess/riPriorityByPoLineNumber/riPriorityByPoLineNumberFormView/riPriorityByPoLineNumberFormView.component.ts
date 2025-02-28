// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { RiPriorityByPoLineNumberFormViewService } from './riPriorityByPoLineNumberFormView.service';
import { RiPriorityByPoLineNumberDomain } from '../riPriorityByPoLineNumber.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../baseComponent.controller';
import $log from 'hlog';
import lodash from 'lodash';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../../common/enums-angular';
import { PoNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { RiPriorityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityUpdateRequestDTO.model';

@Component({
    selector: 'ri-priority-by-po-line-number-form-view',
    templateUrl: './riPriorityByPoLineNumberFormView.html'
})
export class RiPriorityByPoLineNumberFormView extends BaseComponentController implements OnInit, OnDestroy {
    riPriorityByPoLineNumberFormViewService: RiPriorityByPoLineNumberFormViewService;
    angularDataService: AngularDataService;
    domain: RiPriorityByPoLineNumberDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newRiPriorityByPoLineNumberRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindFormComponent: PoNumberFindFormComponent;

    poNumberMRUValues?: string[];
    priorityComboList?: string[];
    constructor(riPriorityByPoLineNumberFormViewService: RiPriorityByPoLineNumberFormViewService, angularDataService: AngularDataService,
        riPriorityByPoLineNumberDomain: RiPriorityByPoLineNumberDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("riPriorityByPoLineNumberFormView", angularDataService, uiRouter, riPriorityByPoLineNumberDomain, tipSharedService);

        this.riPriorityByPoLineNumberFormViewService = riPriorityByPoLineNumberFormViewService;
        this.domain = riPriorityByPoLineNumberDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        
        this.poNumberMRUValues = this.angularDataService.getMRUList('poNumberMRU');
        this.priorityComboList = ['0','1','2','3','4','5','6','7','8','9'];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.poNumber && this.domain.newRecord) {
            let warningMessage = this.vari[0]['PLEASE_ENTER_A_PO_NUMBER'] ? this.vari[0]['PLEASE_ENTER_A_PO_NUMBER'] : 'PLEASE_ENTER_A_PO_NUMBER';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (!this.record.lineNumber && this.domain.newRecord) {
            let warningMessage = this.vari[0]['PLEASE_ENTER_A_PO_LINE_NUMBER'] ? this.vari[0]['PLEASE_ENTER_A_PO_LINE_NUMBER'] : 'PLEASE_ENTER_A_PO_LINE_NUMBER';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        
        // Validate date format for Date Priority Ends field
        if (this.record.clearDate) {
            // For this component, clearDate is a Date object at this point
            const year = this.record.clearDate.getFullYear();
            const currentYear = new Date().getFullYear();
            const minYear = 1900;
            const maxYear = currentYear + 100; // Allow dates up to 100 years in the future
            
            // Check if year is valid (reasonable range)
            if (isNaN(year) || year < minYear || year > maxYear) {
                let warningMessage = this.vari[0]['INVALID_DATE_YEAR'] ? 
                    this.vari[0]['INVALID_DATE_YEAR'] : 
                    `Invalid year in Date Priority Ends. Year must be between ${minYear} and ${maxYear}.`;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        
        return true;
    }

    openPoNumberFindForm() {
        this.poNumberFindFormComponent.showFindForm();
    }

    poNumberFindFormClickOk(data) {
        this.record.poNumber = data[0].poNumber;
    }

    saveData() {
        if (this.validationCheck()) {
            
            if (this.record.poNumber) {
                this.angularDataService.addMRUEntry('poNumberMRU', this.record.poNumber);
            }

            let params : RiPriorityUpdateRequestDTO = {
                riPriorityRecord: this.copyAndConvertDataForServer(this.record),
                isNew:            this.domain.newRecord,
            };
    
            this.riPriorityByPoLineNumberFormViewService.saveOrUpdateRiPriority(params).subscribe(data => {
                if (data?.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data?.riPriorityRecord) {
                    this.domain.currentSelectedRecord = data.riPriorityRecord;
                    this.convertDataForUI(this.domain.currentSelectedRecord);

                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.riPriorityRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data.riPriorityRecord);
                    this.domain.clearFlags();

                    if (data.priorityChangeList && data.priorityChangeList.length > 0) {
                        let warningMessage = this.vari[0].OPEN_RECEIPTS_AGAINST_NEW_PRIORITY;
                        warningMessage = warningMessage.replace("%1%", this.vari[0].PO_NUMBER + " and " + this.vari[0].PO_LINE_NUMBER);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.updateRiRecordsPrioritys();
                            }
                        });
                    }
                }
            });
        }
    }

    updateRiRecordsPrioritys() {
        let params: RiPriorityUpdateRequestDTO = {
            riPriorityRecord: this.copyAndConvertDataForServer(this.record),
            loginId:          this.userData.loginId,
            businessUnit:     this.userData.businessUnit,
        };

        this.riPriorityByPoLineNumberFormViewService.updateRiRecordsPriority(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    convertDataForUI(item) {
        item.clearDateText = item.clearDate;
        item.clearDate = new Date(item.clearDate);
    }

    copyAndConvertDataForServer(item) {
        let newItem = lodash.cloneDeep(item);
        newItem.clearDate = this.angularDataService.dateToFrmtDateDetailed(item.clearDate);
        delete newItem.addedByName;
        delete newItem.editByName;
        return newItem;
    }


    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.riPriorityPk == record.riPriorityPk;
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
        this.readOnly = this.userData.businessUnit != record.businessUnit || this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}

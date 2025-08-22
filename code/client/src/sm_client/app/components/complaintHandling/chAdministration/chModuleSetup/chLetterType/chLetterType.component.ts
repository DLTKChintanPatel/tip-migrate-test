import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// TODO: Fix hlog import - import $log from "hlog";
import { ChLetterTypeCommonController } from "./chLetterTypeCommon.controller";
import { ChLetterTypeDomain } from "./chLetterType.domain";
import { ChLetterTypeService } from "./chLetterType.service";
import { GenericCodeMaintenanceTabsComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component";
import * as lodash from 'lodash';
import { SaveOrUpdateChLetterTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveOrUpdateChLetterTypeRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';

@Component({
    selector: 'ch-letter-type',
    templateUrl: './chLetterType.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule
    ],
    
})

export class ChLetterTypeComponent extends ChLetterTypeCommonController implements OnInit, OnDestroy{
    chLetterTypeService: ChLetterTypeService;
    angularDataService: AngularDataService;
    domain: ChLetterTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(chLetterTypeService: ChLetterTypeService, angularDataService: AngularDataService, chLetterTypeDomain: ChLetterTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("chLetterType", angularDataService, navigationService, chLetterTypeDomain, tipSharedService);
        
        this.chLetterTypeService = chLetterTypeService;
        this.angularDataService = angularDataService;
        this.domain = chLetterTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.domain.screenReadOnly = true;
        if (this.userData.menuAccessMap["CHfrmChStandardLetter506"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    allowPrev() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults() && this.domain.getCurrentRecordIndex() > 0;
    }

    allowNext() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults()
            && this.domain.getCurrentRecordIndex() < this.domain.getCurrentGridResults().length - 1;
    }

    firstRecord() {
        this.domain.setCurrentRecordIndex(0);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    prevRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    nextRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() + 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    lastRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentGridResults().length - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    canAdd() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) && !this.domain.recordEdited;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && this.domain.recordEdited;
    }
    
    convertBooleanToString(data) {
        this.checkBoxes.forEach(checkBox => {
            data[checkBox] = data[checkBox] ? 'T' : 'F';
        });
        return data;
    }

    validationCheck() {
        if (!this.domain.modifiedRecord.chLetterType || this.domain.modifiedRecord.chLetterType == '') {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_STANDARD_LETTER_TYPE_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        if (this.domain.modifiedRecord.chLetterTypeOrder === undefined || this.domain.modifiedRecord.chLetterTypeOrder.toString() === '' || this.domain.modifiedRecord.chLetterTypeOrder === null) {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_STANDARD_LETTER_TYPE_ORDER_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }

        return false;
    }

    saveChanges() {
        if (this.validationCheck()) {
            return;
        }
        let params : SaveOrUpdateChLetterTypeRequestDTO = {
            "chLetterType": this.convertBooleanToString({ ...this.domain.modifiedRecord }),
            "isNew":        this.domain.newRecord ? true : false,
            "isDeleting":   false,
            "businessUnit": this.userData.businessUnit
        };

        if (this.domain.newRecord) {
            if (this.domain.modifiedIntroductionText && this.domain.modifiedIntroductionText != '') {
                params.introductionText = this.domain.modifiedIntroductionText;
                params.introductionUpdated = true;
            }
            if (this.domain.modifiedClosingText && this.domain.modifiedClosingText != '') {
                params.closingText = this.domain.modifiedClosingText;
                params.closingUpdated = true;
            }
        } else {
            if (this.domain.loadIntroductionMemo == false && this.domain.modifiedIntroductionText != this.domain.originalIntroductionText) {
                params.introductionText = this.domain.modifiedIntroductionText;
                params.introductionUpdated = true;
            }
            if (this.domain.loadClosingMemo == false && this.domain.modifiedClosingText != this.domain.originalClosingText) {
                params.closingText = this.domain.modifiedClosingText;
                params.closingUpdated = true;
            }
        }

        this.chLetterTypeService.saveOrUpdateRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.chLetterType = this.convertStringToBoolean(data.chLetterType);
                if (!params.isNew) {
                    let chLetterType = lodash.cloneDeep(data.chLetterType);
                    let index = this.domain.originalGridData.findIndex(row => lodash.isEqual(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = chLetterType;
                    }
                    if (lodash.isEqual(this.domain.gridDataResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = chLetterType;
                    }
                    this.domain.currentSelectedRecord = chLetterType;
                    this.domain.modifiedRecord = data.chLetterType;
                } else {
                    this.domain.modifiedRecord = lodash.cloneDeep(data.chLetterType);
                    this.domain.originalGridData.push(data.chLetterType);
                    this.domain.gridDataResults.push(data.chLetterType);
                    this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
                }
                setTimeout(() => {
                    this.clearDomainFlags();
                    this.domain.loadIntroductionMemo = true;
                    this.domain.loadClosingMemo = true;
                    this.domain.dispatchEvent("SAVE_CHANGES");
                }, 0);
            }
        });
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.domain.dispatchEvent("CANCEL_CHANGES");
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.modifiedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.modifiedIntroductionText = this.domain.originalIntroductionText;
        this.domain.modifiedClosingText = this.domain.originalClosingText;
    }

    createNewChLetterType() {
        this.navToTab('general');
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.modifiedIntroductionText = "";
        this.domain.modifiedClosingText = "";
        this.domain.modifiedRecord = this.defaultValues();
    }

    defaultValues() {
        let newLetterType =  {
            "dfltLinesHeader": 0,
            "dfltLinesFooter": 0,
            "businessUnit":    this.userData.businessUnit
        };
        return this.convertStringToBoolean(newLetterType);
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.modifiedRecord = lodash.cloneDeep(record);
        this.domain.loadIntroductionMemo = true;
        this.domain.loadClosingMemo = true;
        this.domain.dispatchEvent("RECORD_CHANGED");
    }

    deleteSelectedRecord() {
        let params : SaveOrUpdateChLetterTypeRequestDTO = {
            "chLetterType": {
                ...this.domain.currentSelectedRecord,
            },
            "isNew":        false,
            "isDeleting":   true,
            "businessUnit": this.userData.businessUnit,
        };
        params.chLetterType = this.convertBooleanToString(params.chLetterType);
        this.chLetterTypeService.saveOrUpdateRecord(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.getCurrentGridResults().splice(this.domain.getCurrentRecordIndex(), 1);
        this.domain.setOriginalGridData(this.domain.getOriginalGridData().filter((item) => item !== this.domain.getCurrentSelectedRecord()));
        if (this.domain.getCurrentGridResults().length == 0) {
            this.domain.setCurrentRecordIndex(0);
            this.domain.setCurrentSelectedRecord(null);
            this.navToTab('list');
        } else if (this.domain.getCurrentRecordIndex() == this.domain.getCurrentGridResults().length) {
            this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        }
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                // if(!transitionInfo.goingToState.includes('app.chlettertype')) this.domain.clear();
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}// Missing CommonModule export

import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {MDCategoryCodeDomain} from './mdCategoryCode.domain';
import BaseComponentController from '../../baseComponent.controller';
import * as lodash from 'lodash';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';

export class MDCategoryCodeCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    mdCategoryCodeService: any;
    domain: MDCategoryCodeDomain;
 
    constructor(name: string, mdCategoryCodeService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, mdCategoryCodeDomain: MDCategoryCodeDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, angularDataService, navigationService, mdCategoryCodeDomain, tipSharedService, router);
        this.domain = mdCategoryCodeDomain;
        this.mdCategoryCodeService = mdCategoryCodeService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    saveData() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    cancelData() {
        this.domain.dispatchEvent('CANCEL_DATA');
    }

    createRecord() {
        this.domain.isNew = true;
        this.domain.dispatchEvent('CREATE_RECORD');
        this.router.navigate(['/app/codemaintenance/mdcategorycode/mdcategorycodeformview']);
    }
    prevRecord() {
        if (this.domain.currentMDCategoryCodeGridResults && this.domain.currentMDCategoryCodeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentMDCategoryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentMDCategoryCodeGridResults && this.domain.currentMDCategoryCodeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentMDCategoryCodeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentMDCategoryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentMDCategoryCodeGridResults && this.domain.currentMDCategoryCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentMDCategoryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentMDCategoryCodeGridResults && this.domain.currentMDCategoryCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentMDCategoryCodeGridResults.length - 1;
            this.setRecord(this.domain.currentMDCategoryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }
    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev() {
        return this.domain.currentMDCategoryCodeGridResults && this.domain.currentMDCategoryCodeGridResults.length && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentMDCategoryCodeGridResults && this.domain.currentMDCategoryCodeGridResults.length && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.currentMDCategoryCodeGridResults.length - 1);
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmGCategoryCode953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmGCategoryCode953 && this.userData.menuAccessMap.MDfrmGCategoryCode953.accessType == 'E') {
            this.domain.screenIsViewOnly = false;
        } else {
            this.domain.screenIsViewOnly = true;
        }
    }

    removeFromList() {
        let index = this.domain.originalGridData.findIndex(item => {
            return item.category == this.domain.currentSelectedRecord.category && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
        });
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        index = this.domain.currentMDCategoryCodeGridResults.findIndex(item => {
            return item.category == this.domain.currentSelectedRecord.category && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
        });
        if (index != -1) {
            this.domain.currentMDCategoryCodeGridResults.splice(index, 1);
        }

        if (this.domain.currentMDCategoryCodeGridResults.length > 0) {
            if (this.domain.currentMDCategoryCodeGridResults.length == this.domain.currentRecordIndex) {
                this.domain.currentRecordIndex--;
            }
            this.setRecord(this.domain.currentMDCategoryCodeGridResults[this.domain.currentRecordIndex]);
        } else {
            this.domain.currentRecordIndex = 0;
            this.setRecord(null);
        }
    }

    updateList(record) {
        if (!this.domain.isNew) {
            if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                let rowIndex = this.domain.originalGridData.findIndex(item => {
                    return item.category == record.category && item.businessUnit == record.businessUnit;
                });
                if (rowIndex != -1) {
                    this.domain.originalGridData[rowIndex] = record;
                }
            }
        } else {
            this.domain.originalGridData.push(record);

            this.domain.isNew = false;
        }
        this.setRecord(record);
        if (this.domain.isNew) {
            this.domain.isNew = false;
        }
        this.domain.saveDataDisable = true;
    }
    
    updateRecord(record, newStatus, deleteOrReactivate) {
        record.RStatus = newStatus;

        let params = {
            "gCategory":      lodash.cloneDeep(record),
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": deleteOrReactivate == true && newStatus == 'A'
        };
        this.mdCategoryCodeService.saveUpdateGCategory(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("updateApprovalGroup:", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                warningMessage = warningMessage.replace("%1%", this.vari[0].CATEGORY_CODE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (deleteOrReactivate) {
                    this.removeFromList();
                } else {
                    this.updateList(data.gCategory);
                }
            }
        });
    }
    deleteRecord() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "I", true);
                }
            });
    }

    reactivate() {
        let warningMessage = this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE");
        warningMessage = warningMessage.replace("%1%", this.getVariMessage("CATEGORY_CODE"));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "A", true);
                }
            });
    }
}

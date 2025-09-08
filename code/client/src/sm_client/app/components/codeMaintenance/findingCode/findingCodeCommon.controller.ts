import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {FindingCodeDomain} from './findingCode.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

export class FindingCodeCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    findingCodeService: any;
    domain: FindingCodeDomain;
 
    constructor(name: string, findingCodeService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, findingCodeDomain: FindingCodeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, findingCodeDomain, tipSharedService, router);
        this.domain = findingCodeDomain;
        this.findingCodeService = findingCodeService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmFinding953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmFinding953 && this.userData.menuAccessMap.MDfrmFinding953.accessType == 'E' ) {
            if (!isNullOrEmpty(this.domain.currentSelectedRecord) && this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit) {
                this.domain.isScreenReadOnly = true;
            } else {
                this.domain.isScreenReadOnly = false;
            }
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    allowNext() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.originalGridDataResults.length - 1 ) ) ? true : false;
    }

    allowPrev() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('FINDING_CODE_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteorReactivateSelectedRecord();
                }
            });
    }

    openReactiveConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].FINDING_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteorReactivateSelectedRecord();
                }
            });
    }

    deleteorReactivateSelectedRecord() {
        let params = {
            "findingCode":  this.domain.currentSelectedRecord.findingCode,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.findingCodeService.deleteOrReactivateFindingCode(params).subscribe(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].FINDING_CODE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.findIndex(item => {
            return item.findingCode == this.domain.currentSelectedRecord.findingCode && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
        });
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        index = this.domain.originalGridDataResults.findIndex(item => {
            return item.findingCode == this.domain.currentSelectedRecord.findingCode && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
        });
        if (index != -1) {
            this.domain.originalGridDataResults.splice(index, 1);
        }

        if (this.domain.originalGridDataResults.length > 0) {
            if (this.domain.originalGridDataResults.length == this.domain.currentRecordIndex) {
                this.domain.currentRecordIndex--;
            }
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.domain.currentRecordIndex = 0;
            this.setRecord(null);
        }
    }

    createNewFindingCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.dispatchEvent('FINDING_CODE_RECORD_CHANGED');
        this.router.navigate(['/app/codemaintenance/findingcode/findingcodeformview']);
    }

    cancelChanges() {
        this.clearFlags();
        this.domain.dispatchEvent('FINDING_CODE_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_FINDING_CODE_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    convertDataForUI(item) {
        item.isReplacementFindingValue = item.isReplacementFinding == 'T' ? true : false;
        item.isDfltReplacementFindingValue = item.isDfltReplacementFinding == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.isReplacementFinding = item.isReplacementFindingValue == true ? 'T' : 'F';
        item.isDfltReplacementFinding = item.isDfltReplacementFindingValue == true ? 'T' : 'F';
    }
   
}

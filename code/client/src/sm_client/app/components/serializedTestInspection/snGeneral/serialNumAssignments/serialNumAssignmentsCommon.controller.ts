import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { SerialNumAssignmentsDomain } from "./serialNumAssignments.domain";
import { SerialNumAssignmentsService } from "./serialNumAssignments.service";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { InternalCustSerialNumRelUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/internalCustSerialNumRelUpdateRequestDTO.model";
import { dateToFrmtDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { SerialNumberAssignmentsQueryResultObj } from "src/sm_client/app/common/dataservice/dto/serialNumberAssignmentsQueryResultObj.model";

export class SerialNumAssignmentsCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    domain: SerialNumAssignmentsDomain;

    constructor(public name: string, public serialNumAssignmentsService: SerialNumAssignmentsService, serialNumAssignmentsDomain: SerialNumAssignmentsDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, serialNumAssignmentsDomain, tipSharedService, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = serialNumAssignmentsDomain;
    }

    onInit(): void {
        super.onInit()
    }

    onDestroy(): void {
        super.onDestroy()
    }

    isSerialNumAssignmentsViewOnly(): boolean {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    dataModified(): void {
        if (!this.isSerialNumAssignmentsViewOnly()) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    saveDataToDb (isDeleting: boolean, doBroadcast = true): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if (this.domain.selectedListRow) {
                this.domain.selectedListRow.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.commentsText);
                if (this.domain.selectedListRow.workOrder && this.domain.selectedListRow.gserialAssignPk == 0) {
                    this.angularDataService.addMRUEntry('workOrderMRU', this.domain.selectedListRow.workOrder);
                }
                if (this.domain.selectedListRow.partNumber && this.domain.selectedListRow.gserialAssignPk == 0) {
                    this.angularDataService.addMRUEntry('partNumberMRU', this.domain.selectedListRow.partNumber);
                }
                if (this.domain.selectedListRow.customerNumber) {
                    this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.selectedListRow.customerNumber);
                }
                let params: InternalCustSerialNumRelUpdateRequestDTO = {
                    "gSerialAssignRecord": lodash.cloneDeep(this.domain.selectedListRow),
                    "businessUnit":        this.domain.selectedListRow.businessUnit,
                    "isUpdating":          !isDeleting && this.domain.selectedListRow.gserialAssignPk > 0 ? true : false,
                    "isCreating":          (this.domain.selectedListRow.gserialAssignPk != 0 && this.domain.selectedListRow.gserialAssignPk > 0) ? false : true,
                    "isDeleting":          isDeleting ? true : false,
                    "fromScreen":          "SN_ASSIGNMENTS"
                };
                params.gSerialAssignRecord.opdatetime = dateToFrmtDate(params.gSerialAssignRecord.opdatetime);
                this.serialNumAssignmentsService.updateInternalCustSerialNumRel(params).subscribe(data =>{
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateDmWhereUsedList();
                        if (params.isUpdating) {
                            data.gSerialAssignRecord.opdatetime = frmtDateToDate(data.gSerialAssignRecord.opdatetime);
                            let rowIndex = this.domain.serialNumAssignmentsGridData.findIndex(row => row.GSerialAssignPk == this.domain.selectedListRow.GSerialAssignPk);
                            if (rowIndex > -1) {
                                this.domain.serialNumAssignmentsGridData[rowIndex] = data.gSerialAssignRecord;
                            }
                            this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex] = data.gSerialAssignRecord;
                        } else if (params.isCreating) {
                            data.gSerialAssignRecord.opdatetime = frmtDateToDate(data.gSerialAssignRecord.opdatetime);
                            this.domain.serialNumAssignmentsGridData.push(data.gSerialAssignRecord);
                            if (this.domain.currentGridResults == undefined) {
                                this.domain.currentGridResults = [];
                            }
                            this.domain.currentGridResults.push(data.gSerialAssignRecord);
                            this.domain.currentSerialNumAssignmentsRecordIndex = this.domain.currentGridResults.length - 1;
                        } else if (params.isDeleting) {
                            if (this.domain.serialNumAssignmentsGridData && this.domain.serialNumAssignmentsGridData.length > 0) {
                                let rowIndex = this.domain.serialNumAssignmentsGridData.findIndex(row => row.gserialAssignPk == this.domain.selectedListRow.gserialAssignPk);
                                if (rowIndex > -1) {
                                    this.domain.serialNumAssignmentsGridData.splice(rowIndex, 1);
                                }
                            }
                            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                                this.domain.currentGridResults.splice(this.domain.currentSerialNumAssignmentsRecordIndex, 1);
                                if (this.domain.currentGridResults.length > 0) {
                                    if (this.domain.currentSerialNumAssignmentsRecordIndex > 0) {
                                        this.domain.currentSerialNumAssignmentsRecordIndex--;
                                    }
                                    this.setRecord(this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex], false);
                                } else {
                                    this.domain.selectedListRow = null;
                                    this.domain.originalRecord = null;
                                }
                                this.domain.selectedListRow = null;
                                this.domain.originalRecord = null;
                                this.navigateWithReload("/app/serialnumassignments/serialnumassignmentslist", {});
                                return;
                            }
                            this.domain.dispatchEvent('DELETE_RECORD');
                            if (!this.domain.serialNumAssignmentsGridData || this.domain.serialNumAssignmentsGridData.length == 0) {
                                this.navigate(['/app/serialnumassignments/serialnumassignmentsquery'], {});
                            }
                            return;
                        }
                        this.setRecord(data.gSerialAssignRecord, doBroadcast);
                    }
                });
            }
        });
    }

    setRecord (record: SerialNumberAssignmentsQueryResultObj, doBroadcast = true): void {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        if (doBroadcast) {
            this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        }
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            this.domain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.domain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp,
                    attachmentGrp: this.domain.selectedListRow.custSnAttachmentGrp
                };
            });

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.domain.allAttachmentBarSettings,
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }
}
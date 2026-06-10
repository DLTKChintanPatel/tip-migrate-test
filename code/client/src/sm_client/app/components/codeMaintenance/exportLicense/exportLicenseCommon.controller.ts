import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController, { StateTransitionInfo } from '../../baseComponent.controller';
import { ExportLicenseDomain } from './exportLicense.domain';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { AcExportLicense } from 'src/sm_client/app/common/dataservice/domain/acExportLicense.model';
import { AcExportLicenseDetailDTO } from 'src/sm_client/app/common/dataservice/dto/acExportLicenseDetailDTO.model';
import * as lodash from 'lodash';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ExportLicenseUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseUpdateRequestDTO.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ExportLicenseGetResponseDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseGetResponseDTO.model';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

export class ExportLicenseCommonController extends BaseComponentController {
    exportLicenseService: any;
    messageDialogBoxService: MessageDialogBoxService;
    domain: ExportLicenseDomain;
    dateTypes: string[];
    prevAttachGrp: number;

    constructor(name: string, exportLicenseDomain: ExportLicenseDomain, tipSharedService: TipSharedService, exportLicenseService: any, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);
        this.exportLicenseService = exportLicenseService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = exportLicenseDomain;
        this.dateTypes = ['exportDatePrepared', 'exportDateValid', 'exportDatePreparedFrom', 'exportDatePreparedTo', 'exportDateValidTo', 'exportDateValidFrom'];
    }

    getLoginRecordsFromDomain(element: AcExportLicenseDetailDTO) {
        return element.recordType == "L";
    }

    getCountryRecordsFromDomain(element: AcExportLicenseDetailDTO) {
        return element.recordType == "C";
    }

    getUpperPartRecordsFromDomain(element: AcExportLicenseDetailDTO) {
        return element.recordType == "U";
    }

    getLowerPartRecordsFromDomain(element: AcExportLicenseDetailDTO) {
        return element.recordType == "P";
    }

    getDomainRelationRecordIndexByGivenField(fieldName: string, fieldValue: string | number, recordType: "C" | "L" | "U" | "P") {
        for (let i = 0;i < this.domain.exportLicenseRelations.length;i++) {
            if (fieldValue == this.domain.exportLicenseRelations[i][fieldName] && this.domain.exportLicenseRelations[i].recordType == recordType) {
                return i;
            }
        }
        return null;
    }

    convertDataForServer(record: AcExportLicense) {
        for (let dateType of this.dateTypes) {
            record[dateType] = record[dateType] ? dateToFrmtDate(record[dateType]) : null;
        }
    }

    convertDataForUI(record: AcExportLicense) {
        for (let dateType of this.dateTypes) {
            record[dateType] = record[dateType] ? dateToFrmtDateYyyyMmDd(record[dateType]) : null;
        }
    }

    async loadExportLicenseData() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.elsn > 0) {
            let params = {
                "elsn":         this.domain.currentSelectedRecord.elsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            return firstValueFrom(this.exportLicenseService.getExportLicenseData(params))
                    .then(resp => {
                        let data = resp as ExportLicenseGetResponseDTO;
                        // TODO: Fix hlog usage - $log.info('getExportLicenseData: ', data);
                        if (data.message) {
                            let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            return false;
                        } else {
                            if (!this.domain.isNewRecord()) {
                            this.domain.exportLicenseRelations = data.exportLicenseRelations;
                            this.domain.orignialExportLicenseRelations = lodash.cloneDeep(this.domain.exportLicenseRelations);
                        }
                            return true;
                        }
                    });
        }
    }

    saveData() {
        let recordCopy: AcExportLicense = lodash.cloneDeep(this.domain.record);
            this.convertDataForServer(recordCopy);
            let params: ExportLicenseUpdateRequestDTO = {
                "exportLicenseRecord":    recordCopy,
                "exportLicenseRelations": this.domain.exportLicenseRelations,
                "loginId":                this.userData.loginId,
                "isNew":                  recordCopy.acExportLicensePk == 0 ? true : false,
                "isDeleting":             false,
                "isReactivate":           false,
                "isCommentUpdating":      this.domain.memoTextEdited,
                "commentText":            this.domain.memoText,
            };
            this.exportLicenseService.saveUpdateExportLicenseData(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('saveUpdateExportLicense: ', data);
                    let messages = ['RECORD_NOT_FOUND', 'EL_LOGIN_IDS_IS_INVALID', 'EL_PART_NUMBERS_IS_INVALID', 'EL_COUNTRY_CODES_IS_INVALID', 
                                    'INVALID_EXPORT_CLASSIFICATION_US', 'INVALID_EXPORT_CLASSIFICATION_UK'];
                    let replaceMessage = this.lang().EXPORT_LICENSE;
                    if (data.message && messages.includes(data.message)) {
                        replaceMessage =  data.invalidData;
                    }
                    if (data.message) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        warningMessage = warningMessage.replace("%1%", replaceMessage);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateDmWhereUsedList();
                        this.convertDataForUI(data.exportLicenseRecord);
                        if(!params.isNew) {
                            this.updateDmWhereAfterLicenseUpdate(this.domain.currentSelectedRecord.exportLicense, data.exportLicenseRecord.exportLicense);
                        }
                        this.domain.currentSelectedRecord = data.exportLicenseRecord;
                        this.domain.exportLicenseRelations = data.exportLicenseRelations;
                        this.domain.orignialExportLicenseRelations = lodash.cloneDeep(this.domain.exportLicenseRelations);
                        this.domain.copycurrentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.updateRecordInGrid(data.exportLicenseRecord, this.filterBy.bind(this));
                        this.changeRecordTo(data.exportLicenseRecord);
                        this.domain.clearFlags();
                        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                    }
                });
    }

    filterBy(record: AcExportLicense, item: AcExportLicense) {
        return item.elsn == record.elsn && record.businessUnit == record.businessUnit;
    }

    changeRecordTo(record: AcExportLicense) {
        this.domain.record = record ? lodash.cloneDeep(record) : {};
        this.recordChanged(this.domain.record);
        this.prevAttachGrp = this.domain.record.attachmentGrp;
    }

    recordChanged(record: AcExportLicense) {
        this.domain.record = record;
        this.domain.readOnly = this.domain.isViewOnly() || !this.domain.currentSelectedRecord || (!this.domain.isNewRecord() && 
        ((this.domain.getCurrentSelectedRecord().businessUnit != this.userData.businessUnit) || (this.domain.getCurrentSelectedRecord().RStatus != "A")));
    }

    updateRecordInGrid(record: any, filterBy: Function) {
        this.domain.setCurrentSelectedRecord(record);
        
        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex((item) => filterBy(record, item));
        if (index != -1) {
            originalGridData[index] = record;
        } else {
            originalGridData.push(record);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        index = currentGridResults.findIndex((item) => filterBy(record, item));
        if (index != -1) {
            currentGridResults[index] = record;
        } else {
            currentGridResults.push(record);
            this.domain.setCurrentRecordIndex(currentGridResults.length-1);
        }
        this.domain.setCurrentGridResults(currentGridResults);
    }

    updateDmWhereUsedList(): void {
        if (this.domain.commentAttachment) {
            const commentSettings = this.domain.commentAttachment.settings();
            this.domain.commentAttachmentSettings = {
                ...commentSettings,
                prevAttachGrp: this.prevAttachGrp,
                attachmentGrp: this.domain.record.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, null,
                    "Export License", this.domain.record.exportLicense)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.domain.commentAttachmentSettings],
                this.domain.commentAttachment.attachmentService,
                this.domain.commentAttachment.lang()
            );
        }
    }

    updateDmWhereAfterLicenseUpdate(prevLicense?:string, currLicense?: string): void {
        const commentSettings = this.domain.commentAttachment.settings();
        if(commentSettings.prevAttachGrp == commentSettings.attachmentGrp && prevLicense != currLicense) {
            this.applyDmWhereUsedChanges(this.userData.businessUnit, "AC", currLicense,prevLicense, null);
        }
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && !(transitionInfo.leavingState.includes("/exportlicensequery") || transitionInfo.leavingState.includes("/exportlicenselist"))
                        && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
}

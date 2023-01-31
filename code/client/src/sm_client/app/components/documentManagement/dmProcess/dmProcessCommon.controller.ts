import $log from 'hlog';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessDomain } from "./dmProcess.domain";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { DmProcessService } from "./dmProcess.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import { DmRecordGetResponseDTO } from "src/sm_client/app/common/dataservice/dto/dmRecordGetResponseDTO.model";
import { DmPwadmin } from "src/sm_client/app/common/dataservice/domain/dmPwadmin.model";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { DmDocument } from "src/sm_client/app/common/dataservice/domain/dmDocument.model";
import { DmRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmRecordGetRequestDTO.model";

export type AttachmentUploadDTO = {
    "file"?: File,
    "filename"?: string,
    "documentStoredAs"?: DocumentStoredAsType,
    "businessUnit"?: string,
    "document"?: string,
    "docAuthor"?: string, 
    "owner"?: string,
    "autoFillTitle"?: boolean,
    "autoSaveDoc"?: boolean,
    "autoProcessFromWe"?: boolean,
    "autoReleaseDoc"?: boolean,
    "dmrsn"?: number
}

export interface ExtendedDmData extends DmRecordGetResponseDTO {
    attachedDocuments?: AttachmentUploadDTO[];
}

export type DocumentStoredAsType = "P" | "S";

export class DmProcessCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    pwAdmin: DmPwadmin;
    goToApprovals: boolean;

    constructor(public name: string, public domain: DmProcessDomain, public tipSharedService: TipSharedService, 
            public dmProcessService: DmProcessService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        if (!this.domain.startMs) {
            this.domain.startMs = tipSharedService.dataService.getStartMs();
        }

    }

    showWarningMessage(msg: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), MESSAGE_DIALOG_BOX.OK);
    }

    disObsoleteBtn(disFlag: boolean) {
        if ( (this.pwAdmin && this.pwAdmin.allowMarkObs == 'F') || disFlag) {
            this.domain.obsoleteDis = true;
        } else if ( (this.pwAdmin && this.pwAdmin.allowMarkObs == 'T') && !disFlag) {
            this.domain.obsoleteDis = false;
        }
    }

    lockDm(lockSn: number): Promise<RecordLockStatusDTO> {
        if (lockSn) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "DM"
            };
            return firstValueFrom(this.dmProcessService.lockRecord(params)).then(data => {
                if (data && data.lockStatus) {
                    if (data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data.lockStatus);
                        if (data.lockStatus.lockedInOtherSession === 'T') {
                            return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("DM", lockSn).then(() => {
                                        return data.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return data.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(lockSn, false);
                        }
                    } else {
                        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, data.lockStatus);
                        this.updateLockStatus(0, true);
                    }
                    return data.lockStatus;
                }

                return null;
            });
        }
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number): Promise<void> {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.dmProcessService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    updateLockStatus(lockSn: number, lockByOther: boolean) {
        this.domain.lockedDmsn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    showInfoDrillDown(caption: string, params: InfoDrilldownRequestDTO): void {
        this.domain.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, params);
            })
    }

    listGridSelect(rowData: DmDocument, nav: boolean, override: boolean, ignoreRowDataUse = false): void {
        $log.info('listGridSelect', rowData);
        if (rowData && (this.domain.dmData.dmRecord == null || rowData.dmsn != this.domain.dmData.dmRecord.dmsn || override)) {
            this.unlockDm();
            let self = this;
            if (!ignoreRowDataUse) {
                if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0) {
                    this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().indexOf(rowData);
                }
                self.domain.setSelectedListRow(rowData);
            }
            self.domain.clearDmData();

            let request: DmRecordGetRequestDTO = {
                "dmsn":         rowData.dmsn,
                "rowBu":        rowData.businessUnit,
                "businessUnit": self.userData.businessUnit,
                "loginId":      self.userData.loginId,
                "lockRecord":   self.userData.menuAccessMap.DMfrmDmProcess646.accessType === "E" ? true : false
            };
            this.dmProcessService.getDmRecord(request)
                .subscribe(data => {
                    if (data.message && data.messageType === 'WARNING' && ignoreRowDataUse) {
                        this.showWarningMessage(data.message);
                        this.uiRouter.stateService.go('app.dashboard');
                        return;
                    } else if (!data.message || data.messageType === 'INFO' || data.messageType === 'WARNING') {
                        if (data.messageType === 'INFO') {
                            this.domain.screenViewOnly = true;
                            this.showWarningMessage(data.message);
                        } else {
                            this.domain.setScreenViewOnly(this.userData.menuAccessMap.DMfrmDmProcess646 && this.userData.menuAccessMap.DMfrmDmProcess646.accessType == "E" ? false : true);
                        }
                        self.domain.setDmData(data);
                        if (nav) {
                            this.uiRouter.stateService.go('app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {});
                        }
                        if (this.goToApprovals) {
                            this.uiRouter.stateService.go('app.documentmanagement.dmprocess.dmapprovals', {});
                        } else {
                            this.domain.dispatchEvent("SELECTED_ROW_CHANGED");
                        }
                    }
                });
        } else if (rowData && nav && this.domain.dmData.dmRecord) {
            this.uiRouter.stateService.go('app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {});
        }
    }

    unlockDm(): void {
        //use copy data to ensure that the old record gets unlocked when creating new
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.copyDmData.dmRecord.dmsn && !this.domain.screenViewOnly) {
            let request: DmRecordGetRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "dmsn":         this.domain.copyDmData.dmRecord.dmsn
            };
            this.dmProcessService.unlockDocument(request)
                .subscribe(data => {
                    if (data.message && data.message != 'Lock has been removed') {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            this.domain.lockedDmsn = 0;
        }
    }

    unlockDocument(cleanup: boolean): void {
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
            let params: DmRecordGetRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "dmsn":         this.domain.dmData.dmRecord.dmsn
            };
            $log.info('params: ' + params);
            this.dmProcessService.unlockDocument(params, cleanup);
            this.updateLockStatus(0, false);
        }
    }
}
import lodash from 'lodash';
import { RecordLockingRequestDTO } from "../../common/dataservice/dto/recordLockingRequestDTO.model";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { firstValueFrom } from "../../utils/observableUtils";
import BaseComponentController from "../baseComponent.controller";
import { FailureModeEffectsDomain } from "./failureModeEffects.domain";
import { FailureModeEffectsService } from "./failureModeEffects.service";
import { MessageDialogBoxAngularService } from '../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { FailureModeEffectsRequestDTO } from '../../common/dataservice/dto/failureModeEffectsRequestDTO.model';
import { frmtDateDetailedToDate, frmtDateToDate } from '../../utils/dateUtils';
import { isNullOrEmpty, objectIsEmpty } from '../../utils/objectUtils';
import { SupplierDefaultContactRequestDTO } from '../../common/dataservice/dto/supplierDefaultContactRequestDTO.model';

export class FailureModeEffectsCommonController extends BaseComponentController {
    BROADCAST_MESSAGES: any;
    messageDialogBoxService: MessageDialogBoxAngularService;
    subscribedRecords: any;
    // changeSelectedRow: any;


    constructor(public name: string, 
        public failureModeEffectsService: FailureModeEffectsService,
        public domain: FailureModeEffectsDomain,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);

        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
    }

    // #Record Lock
    shouldCheckRecordLockInThisScreen() {
        return this.name != 'failuremodeeffects' && this.getCurrentRecordSn() > 0;
    }

    checkRecordLockStatus(lockSn: number, showInfoMessageIfLockedByOther: boolean) {
        this.resetRecordLockInformation();
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "FME"
        };
        return firstValueFrom(this.failureModeEffectsService.recordLockStatus(params))
            .then(data => {
                this.handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther);
            });
    }

    handleRecordLockStatusResponse(data, lockSn: number, showInfoMessageIfLockedByOther: boolean) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            if (showInfoMessageIfLockedByOther) {
                this.showWarningMessage(this.getRecordLockStatusMessage());
            }
        } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
            return this.handleRecordLockedByLoggedInUser(lockSn, data.lockedInOtherSession, data);
        } else {
            this.resetRecordLockInformation();
        }
    }

    subscribeForRecordLockNotification() {
        if (this.shouldCheckRecordLockInThisScreen()) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.getCurrentRecordSn(), true)
                .then( () => {
                    if ( this.shouldSubscribeToRecordLockForCurrentRecord() ) {
                        this.subscribeFmeRecord();
                    }
                });
        }
    }

    getCurrentRecordSn() {
        return lodash.get(this, "domain.selectedFmeListRow.fmesn", 0);
    }

    resetRecordLockInformation() {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = "";
    }

    shouldSubscribeToRecordLockForCurrentRecord() {
        return this.isCurrentRecordLockedByCurrentSession() || !this.isCurrentRecordLocked();
    }

    setRecordLockedByOther(recordLockStatus) {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = true;
        if (!this.objectIsEmpty(recordLockStatus)) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(recordLockStatus);
        }
        this.makeScreenViewOnly();
    }

    showWarningMessage(msgKey: string) {
        return this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getRecordLockStatusMessage() {
        return this.domain.recordLockStatusMessage;
    }

    handleRecordLockedByLoggedInUser(lockSn: number, lockedInOtherSession: string, recordLockStatus) {
        if (lockedInOtherSession === 'T') {
            return this.showMessageBox("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return this.updateRecordLockWithNewSession("FME", lockSn);
                    } else {
                        this.setRecordLockedByOther(recordLockStatus);
                    }
                });
        } else {
            this.setRecordLockedInCurrentSession(lockSn, recordLockStatus);
        }
        return Promise.resolve();
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number) {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };
        return firstValueFrom(this.failureModeEffectsService.updateRecordLockWithNewSession(params))
            .then(data => {
                if (data) {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                        this.setRecordLockedByOther(data.lockStatus);
                    } else if (data.recordLock) {
                        this.setRecordLockedInCurrentSession(data.recordLock.lockSn, data.lockStatus);
                    } else {
                        this.setRecordLockedByOther(data.lockStatus);
                    }
                }
            });
    }

    unsubscribeFmeRecord() {
        if (this.notificationService) {
            this.domain.subscribedRecords.forEach(fmesn => {
                this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentFmeRecord(fmesn), this);
            });
        }
    }

    subscribeFmeRecord() {
        if (this.notificationService) {
            this.unsubscribeFmeRecord(); // to make sure only one subscription at a time
            this.notificationService.subscribe(this.getSubscriptionTokenForCurrentFmeRecord(), this);
            this.subscribedRecords.push(this.getCurrentRecordSn());
        }
    }

    isCurrentRecordLockedByCurrentSession() {
        return this.getRecordLockedInCurrentSession() > 0;
    }

    isCurrentRecordLocked() {
        return this.isCurrentRecordLockedByCurrentSession() || this.isCurrentRecordLockedByOther();
    }

    setRecordLockedInCurrentSession(sn: number, recordLockStatus) {
        this.domain.lockedSnInCurrentSession = sn;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(recordLockStatus);
    }

    makeScreenViewOnly() {
        this.resetEditFlags();
        this.domain.setIsFmeRecordViewOnly(true);
        this.domain.dispatchEvent(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY);
    }

    showMessageBox(message: string, option: string) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    getSubscriptionTokenForCurrentFmeRecord(fmesn?) {
        if (!fmesn) {
            fmesn = this.getCurrentRecordSn();
        }
        return "FME" + fmesn + this.userData.businessUnit;
    }

    isCurrentRecordLockedByOther() {
        return this.domain.currentRecordLockedByOther;
    }

    getRecordLockedInCurrentSession() {
        return this.domain.lockedSnInCurrentSession;
    }

    resetEditFlags() {
        this.domain.setIsFmeCreating(false);
        this.domain.setIsFmeUpdating(false);
    }

    setCurrentRecord ( record ) {
        this.cleanUpForPreviousRecord();
        this.domain.selectedFmeListRow = record;
        this.setOriginalCurrentFmeRecord();
        this.domain.currentFmeRecordIndex = this.domain.currentGridResults.indexOf(record);
        this.domain.setFmeData({});
        this.getFmeData( record )
            .subscribe( data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.fmeRecord ) {
                    this.setFmeDataInScreen(data);
                    this.domain.dispatchEvent(this.BROADCAST_MESSAGES.FME_RECORD_CHANGED);
                }
            } );
        // TODO:
        // if (this.changeSelectedRow) {
        //     this.changeSelectedRow(false);
        // }
    }

    cleanUpForPreviousRecord() {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockFme(this.getRecordLockedInCurrentSession(), true);
        }
        this.unsubscribeFmeRecord();
    }

    getFmeData(record) {
        let params: FailureModeEffectsRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "fmesn":        record.fmesn,
        };
        return this.failureModeEffectsService.getFmeData( params );
    }

    setOriginalCurrentFmeRecord() {
        let currentSelectedRow = lodash.cloneDeep(this.domain.selectedFmeListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
    }

    setFmeDataInScreen(fmeData) {
        if (fmeData) {
            this.domain.setFmeData(fmeData);
            this.domain.setFmeRecord({ ...this.domain.getFmeRecord(), ...this.domain.getFmeRecordAdditionalInfo() });
            this.formatStringToDate(this.domain.getFmeRecord());
            this.resetFmeRecordTextAttachmentEditFlags(this.domain.getFmeRecord());
            this.domain.setHeaderInfo(this.domain.getFmeRecord());
            if (fmeData.isFmeViewOnly) {
                this.makeScreenViewOnly();
            }
        } else {
            this.setFmeDataInScreen(this.getEmptyFmeData());
        }
    }

    lockFme ( lockSn ) {
        if (lockSn && this.getRecordLockedInCurrentSession() != lockSn) { // not need to lock record which is already locked in current session
            if (this.getRecordLockedInCurrentSession() > 0 ) { // if current session already locked some record and tries to lock anther one then will unlock the previous one
                // cleanUpPromise = this.unlockFme(this.getRecordLockedInCurrentSession(), true);
                this.unlockFme(this.getRecordLockedInCurrentSession(), true);
            }
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "FME",
            };

            return firstValueFrom(this.failureModeEffectsService.lockRecord(params))
                .then(data => {
                    this.handleRecordLockStatusResponse(data.lockStatus, lockSn, false);
                });
        } else {
            return Promise.resolve(false);
        }
    }

    unlockFme ( lockSn: number, cleanup?: boolean ) {
        if (lockSn != 0 && lockSn == this.getRecordLockedInCurrentSession()) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "FME"
            };
            this.dataService.unLockRecord( params, cleanup );
            this.resetRecordLockInformation();
        }
    }

    getAllDateFieldsOfFmeRecord() {
        return [ 'fmeDateCreat', 'dateModified', 'dueDate', 'fmeExtension', 'dateRiskCompleted',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

    /** formate Date field to save the record */
    formatDatesToString (fmeRecord) {
        if (fmeRecord) {
            let allDateFields = this.getAllDateFieldsOfFmeRecord();
            allDateFields.forEach(dateField => {
                fmeRecord[dateField] = fmeRecord[dateField] ? frmtDateDetailedToDate(fmeRecord[dateField]) : null;
            });
        }
    }

    /** formate Date fields for UI */
    formatStringToDate (fmeRecord) {
        if (fmeRecord) {
            let allDateFields = this.getAllDateFieldsOfFmeRecord();
            allDateFields.forEach(dateField => {
                fmeRecord[dateField] = fmeRecord[dateField] ? frmtDateToDate(fmeRecord[dateField]) : null;
            });
        }
    }

    resetFmeRecordTextAttachmentEditFlags(fmeRecord) {
        let textAttachmentEditFlags = [ "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isRiskTextRevised",
            "isApprovalAttachmentRevised", "isClosureAttachmentRevised", "isProcessingAttachRevised", "isRiskAttachmentRevised" ];
        textAttachmentEditFlags.forEach(flagName => fmeRecord[flagName] = 'F');
    }

    getEmptyFmeData() {
        return {
            "fmeRecord":      {},
            "fmeType":        {},
            "additionalInfo": {
                "partDescription": null
            },
            "isFmeViewOnly": true
        };
    }

    getDefaultContacts(fmeRecord) {
        if ( fmeRecord && fmeRecord.fmeSupplier ) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     fmeRecord.fmeSupplier,
                "siteCode":     isNullOrEmpty( fmeRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : fmeRecord.siteCode,
                "businessUnit": fmeRecord.businessUnit
            };
            this.failureModeEffectsService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.contactList.length > 0) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    navigateToIdentification (stateParams = {}, alternateBroadcastMessage = null) {
        if (objectIsEmpty(stateParams) && this.tipSharedService.stateInfoService.getCurrentState().includes('app.failuremodeeffects.fmeidentification')) {
            if (alternateBroadcastMessage) {
                this.domain.dispatchEvent(alternateBroadcastMessage);
            }
        } else {
            this.tipSharedService.uiRouter.stateService.go( 'app.failuremodeeffects.fmeidentification', stateParams );
        }
    }
}
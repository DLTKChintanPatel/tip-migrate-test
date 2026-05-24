'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { RecordLockingRequestDTO } from "../../common/dataservice/dto/recordLockingRequestDTO.model";
import { NotificationService } from "../../common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { firstValueFrom } from "../../utils/observableUtils";
import BaseComponentController, { AttachmentModuleName, CleanUpEvents, StateTransitionInfo } from "../baseComponent.controller";
import { ExtendedFmeRecord, FailureModeEffectsDomain, FmeData } from "./failureModeEffects.domain";
import { FailureModeEffectsService } from "./failureModeEffects.service";
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { FailureModeEffectsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/failureModeEffectsRequestDTO.model';
import { frmtDateDetailedToDate, frmtDateToDate } from '../../utils/dateUtils';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from '../../utils/objectUtils';
import { SupplierDefaultContactRequestDTO } from '../../common/dataservice/dto/supplierDefaultContactRequestDTO.model';
import { FmeCustomDataGetRequestDTO } from '../../common/dataservice/dto/fmeCustomDataGetRequestDTO.model';
import { MemoRequestDTO } from '../../common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from '../../common/dataservice/dto/memoResponseDTO.model';
import { EnableCustomDataCaptureRequestDTO } from '../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model';
import { FmeCustomDataSaveRequestDTO } from '../../common/dataservice/dto/fmeCustomDataSaveRequestDTO.model';
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from '../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipZoomMemoFormComponent } from '../common/tipZoomMemoForm/tipZoomMemoForm.component';
import { InfoDrillDownType } from '../../common/dataservice/dto/infoDrilldownRequestDTO.model';
import { CustomElementGetRequestDTO } from '../../common/dataservice/dto/customElementGetRequestDTO.model';
import { FmeListResultDTO } from '../../common/dataservice/dto/fmeListResultDTO.model';
import { RecordLockStatusDTO } from '../../common/dataservice/dto/recordLockStatusDTO.model';
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from '../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { CustomElementDTO } from '../../common/dataservice/dto/customElementDTO.model';
import { Router } from '@angular/router';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { FmeProcessStatusRequestDTO } from '../../common/dataservice/dto/fmeProcessStatusRequestDTO.model';
import { CustomElementDataDTO } from '../../common/dataservice/dto/customElementDataDTO.model';
import { FmeRecord } from '../../common/dataservice/domain/fmeRecord.model';
import { FmeCustomData } from '../../common/dataservice/domain/fmeCustomData.model';
import { ElementSpecificDataDTO } from '../../common/dataservice/dto/elementSpecificDataDTO.model';
import { uiLayoutUtils } from '../../utils/uiLayoutUtils';
import { prepareSingularMessage } from '../../utils/tipUtils';

export class FailureModeEffectsCommonController extends BaseComponentController {
    BROADCAST_MESSAGES: any;
    messageDialogBoxService: MessageDialogBoxService;
    customElementData: any;
    customElementMemoUpdating: boolean;
    adminDrawerView: TipQaUiElement[];
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    isFromUIConfig: boolean;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    focusId: string;
    zoomMemoForm: TipZoomMemoFormComponent;
    goingToStateWithoutSaving: string;
    zoomElement: TipQaUiElement;
    requireGroupForProcess: boolean;
    dmWhereUsedDataChanged: boolean;
    nextTaskAfterApprovalGroupFindFormClickOk: string;
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    isRecordLockProcessing: boolean = false;
    constructor(public name: string, public failureModeEffectsService: FailureModeEffectsService, public domain: FailureModeEffectsDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.BROADCAST_MESSAGES = {
            "CREATE_FME":                       'FME_RECORD_CREATE',
            "SAVE_FME":                         'FME_RECORD_SAVE',
            "FME_RECORD_CHANGED":               'FME_RECORD_CHANGED',
            "MAKE_SCREEN_VIEW_ONLY":            'MAKE_SCREEN_VIEW_ONLY',
            "HANDLE_PROCESS_VALIDATION_ERRORS": 'HANDLE_PROCESS_VALIDATION_ERRORS',
            "PROCESS_TO_NEXT_STATUS":           'PROCESS_TO_NEXT_STATUS',
            "VALIDATE_REQUIRED_CUSTOM_FIELDS":  'VALIDATE_REQUIRED_CUSTOM_FIELDS',
            "CUSTOM_FIELDS_VALIDATION_SUCCESS": 'CUSTOM_FIELDS_VALIDATION_SUCCESS'
        };

        let menuAccess = this.getMenuAccess('FMEfrmFmeProcess1098');
        if (menuAccess && menuAccess.accessType != 'N') {
            this.domain.userHasEditAccess = menuAccess.accessType == 'E';
        } else {
            // access state error, you shouldn't have gotten here
            this.domain.userHasEditAccess = false;
            this.navigate(['error'], { data: this.getVariMessage('NOT_AUTHORIZED') });
        }
    }

    onInit(): void {
        super.onInit();
        this.activate();
        this.subscribeForRecordLockNotification();
    }

    drilldownAssignedTo(): void {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getFmeRecord().fmeWhoResp, this.lang().ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownRevisedBy(): void {
        if (this.isFromUIConfig) {
            return;
        }
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getFmeRecord().whoModified, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    navigateToTabBasedOnStatus(): void {
        if (this.getFmeRecordToRead().fmeStatus == "WA") {
            this.navigateToApproval();
        } else if (this.getFmeRecordToRead().fmeStatus == "WCL") {
            this.navigateToClosure();
        }
    }

    getFmeRecordToRead(): ExtendedFmeRecord {
        return lodash.cloneDeep(this.domain.getFmeRecord());
    }

    onNotificationArrived(data: any): void {
        if (data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            this.showWarningMessage(this.getRecordLockStatusMessage());
        } else {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "FME", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setRecordLockedByOther(data);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    // #Record Lock
    shouldCheckRecordLockInThisScreen(): boolean {
        return this.name != 'failuremodeeffects' && this.getCurrentRecordSn() > 0;
    }

    checkRecordLockStatus(lockSn: number, showInfoMessageIfLockedByOther: boolean): Promise<any> {
        let previouslock = lodash.cloneDeep(this.domain.currentRecordLockedByOther);
        if (this.domain.doNotCheckRecordLockStatus) {
            this.domain.doNotCheckRecordLockStatus = false;
            return Promise.resolve(null);
        }
        this.resetRecordLockInformation();
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "FME"
        };
        return firstValueFrom(this.failureModeEffectsService.recordLockStatus(params))
            .then(data => {
                this.handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther, previouslock);
                return data;
            });
    }

    handleRecordLockStatusResponse(data: RecordLockStatusDTO, lockSn: number, showInfoMessageIfLockedByOther: boolean, previouslock?: boolean): any {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            if (showInfoMessageIfLockedByOther) {
                this.showWarningMessage(this.getRecordLockStatusMessage());
            }
        } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
            return this.handleRecordLockedByLoggedInUser(lockSn, data.lockedInOtherSession, data);
        } else {
            this.resetRecordLockInformation();
            if(previouslock) {
                this.refreshSelectedRecord();
            }
        }
    }

    subscribeForRecordLockNotification(): void {
        if (this.shouldCheckRecordLockInThisScreen()) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.getCurrentRecordSn(), true)
                .then( () => {
                    if ( this.shouldSubscribeToRecordLockForCurrentRecord() ) {
                        this.subscribeFmeRecord();
                    }
                });
        } else {
            this.domain.doNotCheckRecordLockStatus = false;
        }
    }

    getCurrentRecordSn(): number {
        return lodash.get(this, "domain.selectedFmeListRow.fmesn", 0);
    }

    resetRecordLockInformation(): void {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = "";
    }

    shouldSubscribeToRecordLockForCurrentRecord(): boolean {
        return this.isCurrentRecordLockedByCurrentSession() || !this.isCurrentRecordLocked();
    }

    setRecordLockedByOther(recordLockStatus: RecordLockStatusDTO): void {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = true;
        if (!objectIsEmpty(recordLockStatus)) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(recordLockStatus);
        }
        this.makeScreenViewOnly();
    }

    showWarningMessage(msgKey: string): Promise<any> {
        return this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getRecordLockStatusMessage(): string {
        return this.domain.recordLockStatusMessage;
    }

    handleRecordLockedByLoggedInUser(lockSn: number, lockedInOtherSession: string, recordLockStatus: RecordLockStatusDTO): Promise<any> {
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

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number): Promise<any> {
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

    unsubscribeFmeRecord(): void {
        if (this.notificationService) {
            this.domain.subscribedRecords.forEach(row => {
                this.notificationService.unsubscribe(row.topic, row.scope);
            });
        }
    }

    subscribeFmeRecord(): void {
        if (this.notificationService) {
            this.unsubscribeFmeRecord(); // to make sure only one subscription at a time
            this.notificationService.subscribe(this.getSubscriptionTokenForCurrentFmeRecord(), this);
            this.domain.subscribedRecords.push({topic:  this.getSubscriptionTokenForCurrentFmeRecord(), scope: this });
        }
    }

    isCurrentRecordLockedByCurrentSession(): boolean {
        return this.getRecordLockedInCurrentSession() > 0;
    }

    isCurrentRecordLocked(): boolean {
        return this.isCurrentRecordLockedByCurrentSession() || this.isCurrentRecordLockedByOther();
    }

    setRecordLockedInCurrentSession(sn: number, recordLockStatus: RecordLockStatusDTO): void {
        this.domain.lockedSnInCurrentSession = sn;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(recordLockStatus);
    }

    makeScreenViewOnly(): void {
        this.resetEditFlags();
        this.domain.setIsFmeRecordViewOnly(true);
        this.domain.dispatchEvent(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY);
    }

    showMessageBox(message: string, option: string, preserveSpaces?: boolean): Promise<any> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option, undefined, undefined, preserveSpaces);
    }

    getSubscriptionTokenForCurrentFmeRecord(fmesn?: number): string {
        if (!fmesn) {
            fmesn = this.getCurrentRecordSn();
        }
        return "FME" + fmesn + this.userData.businessUnit;
    }

    isCurrentRecordLockedByOther(): boolean {
        return this.domain.currentRecordLockedByOther;
    }

    getRecordLockedInCurrentSession(): number {
        return this.domain.lockedSnInCurrentSession;
    }

    resetEditFlags(): void {
        this.domain.setIsFmeCreating(false);
        this.domain.setIsFmeUpdating(false);
    }

    setCurrentRecord(record: FmeListResultDTO): void {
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
    }

    cleanUpForPreviousRecord(): void {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockFme(this.getRecordLockedInCurrentSession(), true);
        }
        this.unsubscribeFmeRecord();
    }

    getFmeData(record: FmeListResultDTO): any {
        let params: FailureModeEffectsRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "fmesn":        record.fmesn,
        };
        return this.failureModeEffectsService.getFmeData( params );
    }

    setOriginalCurrentFmeRecord(): void {
        let currentSelectedRow = lodash.cloneDeep(this.domain.selectedFmeListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
    }

    setFmeDataInScreen(fmeData: FmeData): void {
        if (fmeData) {
            this.domain.setFmeData(fmeData);
            this.domain.setFmeRecord({ ...this.domain.getFmeRecord(), ...this.domain.getFmeRecordAdditionalInfo() });
            // Populate fmeStyle from fmeType
            if (fmeData.fmeType && fmeData.fmeType.fmeStyle) {
                this.domain.getFmeRecord().fmeStyle = fmeData.fmeType.fmeStyle;
            }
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

    lockFme(lockSn: number): Promise<any> {
        if (lockSn && this.getRecordLockedInCurrentSession() != lockSn) { // not need to lock record which is already locked in current session
            if (this.getRecordLockedInCurrentSession() > 0 ) { // if current session already locked some record and tries to lock anther one then will unlock the previous one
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

    unlockFme(lockSn: number, cleanup?: boolean): void {
        if (lockSn != 0 && lockSn == this.getRecordLockedInCurrentSession()) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "FME"
            };
            firstValueFrom(this.tipSharedService.angularDataService.unLockRecord(params, cleanup)).then(() => {
                this.domain.doNotCheckRecordLockStatus = false;
            });
            this.resetRecordLockInformation();
        }
    }

    getAllDateFieldsOfFmeRecord(): string[] {
        return [ 'fmeDateCreat', 'dateModified', 'dueDate', 'fmeExtension', 'dateRiskCompleted',
            'taskPlanDateCompleted',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

    /** formate Date field to save the record */
    formatDatesToString(fmeRecord: FmeRecord): void {
        if (fmeRecord) {
            let allDateFields = this.getAllDateFieldsOfFmeRecord();
            allDateFields.forEach(dateField => {
                fmeRecord[dateField] = fmeRecord[dateField] ? frmtDateDetailedToDate(fmeRecord[dateField]) : null;
            });
        }
    }

    /** formate Date fields for UI */
    formatStringToDate(fmeRecord: ExtendedFmeRecord): void {
        if (fmeRecord) {
            let allDateFields = this.getAllDateFieldsOfFmeRecord();
            allDateFields.forEach(dateField => {
                fmeRecord[dateField] = fmeRecord[dateField] ? frmtDateToDate(fmeRecord[dateField]) : null;
            });
        }
    }

    resetFmeRecordTextAttachmentEditFlags(fmeRecord: ExtendedFmeRecord): void {
        let textAttachmentEditFlags = [ "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isRiskTextRevised",
            "isApprovalAttachmentRevised", "isClosureAttachmentRevised", "isProcessingAttachRevised", "isRiskAttachmentRevised" ];
        textAttachmentEditFlags.forEach(flagName => fmeRecord[flagName] = 'F');
    }

    getEmptyFmeData(): any {
        return {
            "fmeRecord":      {},
            "fmeType":        {},
            "additionalInfo": {
                "partDescription": null
            },
            "isFmeViewOnly": true
        };
    }

    getDefaultContacts(fmeRecord: ExtendedFmeRecord): void {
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
                    this.domain.defaultContacts = [];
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

    isScreenReadOnly(): boolean {
        return !this.doesUserHasEditMenuAccessOnScreen() || objectIsEmpty(this.domain.fmeData) || objectIsEmpty(this.domain.getFmeRecord()) || this.domain.isFmeRecordViewOnly();
    }

    doesUserHasEditMenuAccessOnScreen(): boolean {
        return true && this.domain.userHasEditAccess;
    }

    isWebAdminAndFromUiConfig(): boolean {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    isViewOnlyUIConfig(): boolean {
        let menuAccess = this.getMenuAccess('FMEfrmFmeType');
        return menuAccess?.accessType != 'E';
    }

    getListQueryConditions(): any {
        return lodash.get(this, "domain.query.conditions", null);
    }

    saveDataCompleted(fmeData: FmeData, fmeListRow: FmeListResultDTO, insertNewRecord: boolean, unlock: boolean = true): void {
        this.domain.doNotCheckRecordLockStatus = true;
        this.resetEditFlags();
        if (!objectIsEmpty(fmeData)) {
            this.setFmeDataInScreen(fmeData);
        }
        if (!objectIsEmpty(fmeListRow)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(fmeListRow);
            }
            this.updateSelectedListRow(fmeListRow);
        }
        if (unlock) {
            this.unlockFme(this.domain.getFmeRecord().fmesn, true);
        }
    }

    insertRecordIntoGrid(listRow: FmeListResultDTO): void {
        let originalGridList = this.getOriginalGridRecords();
        let gridListResult = this.getCurrentGridRecords();

        gridListResult.push(listRow);
        originalGridList.push(listRow);
        this.domain.currentFmeRecordIndex = gridListResult.length - 1;
        this.domain.setSelectedListRow(listRow);
    }

    updateSelectedListRow(fmeListRow: FmeListResultDTO): void {
        let selectedListRow = this.domain.getSelectedListRow();
        if (objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, fmeListRow);
        let matchFunction = (fmeRec1, fmeRec2) =>  fmeRec1.fmesn == fmeRec2.fmesn && fmeRec1.businessUnit == fmeRec2.businessUnit;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), fmeListRow, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), fmeListRow, matchFunction);
        this.domain.setSelectedListRow(selectedListRow);
        this.domain.setOriginalCurrentSelectedRow(selectedListRow);
    }

    findAndMergeRecordOnList(list: FmeListResultDTO[], record: FmeListResultDTO, match = (a, b) => false): void {
        let item = list.find(element =>  match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    getCurrentGridRecords(): FmeListResultDTO[] {
        if (!this.domain.currentGridResults || this.domain.currentGridResults.length == 0) {
            this.domain.currentGridResults = [];
        }
        return this.domain.currentGridResults;
    }

    getOriginalGridRecords(): FmeListResultDTO[] {
        if (!this.domain.originalFmeGridData || this.domain.originalFmeGridData.length == 0) {
            this.domain.originalFmeGridData = [];
        }
        return this.domain.originalFmeGridData;
    }

    dataModified(lockRecord: boolean = true): void {
        this.domain.setIsFmeUpdating(true);
        if (lockRecord && !this.domain.isFmeCreating) {
           this.lockFmeRecord(this.domain.getFmeRecord().fmesn);
        }
    }

    lockFmeRecord(fmesn: number): Promise<RecordLockStatusDTO> {
        if(!this.isRecordLockProcessing) {
            this.isRecordLockProcessing = true;
            return this.lockFme(fmesn).then((result)=>{
                this.isRecordLockProcessing = false;
                return result;
            })
        } else {
            return Promise.resolve(null);
        }
    }

    navigateToIdentification(stateParams = {}, alternateBroadcastMessage = null): void {
        if (objectIsEmpty(stateParams) && this.tipSharedService.stateInfoService.getCurrentState().includes('/app/failuremodeeffects/fmeidentification')) {
            if (alternateBroadcastMessage) {
                this.domain.dispatchEvent(alternateBroadcastMessage);
            }
        } else {
            this.navigate(['/app/failuremodeeffects/fmeidentification'], stateParams);
        }
    }

    navigateToProcessing(): void {
        this.navigate(['/app/failuremodeeffects/fmeprocessing']);
    }

    navigateToApproval(): void {
        this.navigate(['/app/failuremodeeffects/fmeapprovals']);
    }

    navigateToClosure(): void {
        this.navigate(['/app/failuremodeeffects/fmeclosure']);
    }

    validateRequiredCustomFields(viewList: string[] = []): boolean {
        let isValid = true;
        let invalidCustomElements: TipQaUiElement[] = [];
        viewList.forEach(viewName => {
            this.getInvalidCustomElements(viewName, invalidCustomElements);
        });
        if (invalidCustomElements && invalidCustomElements.length > 0) {
            isValid = false;
            let errorMessage = this.prepareErrorMessageForCustomElements(invalidCustomElements);
            this.showErrorMessageForInvalidFields(errorMessage);
        }
        return isValid;
    }

    getInvalidCustomElements(viewName: string, invalidCustomElements: TipQaUiElement[]): void {
        this[viewName].forEach(element => {
            if (!this.isElementValid(element)) {
                invalidCustomElements.push(element.label);
            }
        });
    }

    isElementValid(element: TipQaUiElement): boolean {
        let isValid = true;
        if (element.isCustomElement && element.isRequired  && isNullOrEmpty(this.customElementData[element.bindValue])) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.focusId = "" + element.id;
            isValid = false;
        }
        return isValid;
    }

    prepareErrorMessageForCustomElements(invalidCustomElements: TipQaUiElement[]): string {
        let errorMessage = '';
        invalidCustomElements.forEach(key => {
            let str = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD");
            errorMessage += str.replace("%1%", this.getVariMessage(key)) + '\n';
        });
        return errorMessage;
    }

    showErrorMessageForInvalidFields(errorMessage: string) {
        this.showWarningMessage(errorMessage)
            .then(() => this.doFocus());
    }

    doFocus(): void {
        let focusId = this.focusId;
        this.focusId = "";
        if (focusId) {
            setTimeout(() => {
                $('#' + focusId).focus();
            }, 0);
        }
    }

    handleValidationErrors(message: string, ignoreUiElements?: any): any {
        let notFoundFields: string[] = [];
        let invalidFields: string[] = [];
        let errors = JSON.parse(message);

        Object.keys(errors).forEach(key => {
            if (errors[key] == 'V' || errors[key] == 'N') {
                if (!ignoreUiElements && this.lookUpUIElementById && this.lookUpUIElementById.get(key)) {
                    this.lookUpUIElementById.get(key).drawRedBorder = true;
                }
                invalidFields.push(key);
            } else {
                notFoundFields.push(key);
            }
        });
        return this.getPreventOrWarningMessages(invalidFields, notFoundFields);
    }

    getPreventOrWarningMessages(invalidFields: string[], notFoundFields: string[]): any {
        let errorAndWarningMessageObj = {};
        if (invalidFields && invalidFields.length > 0) {
            errorAndWarningMessageObj["errorMessage"] = this.prepareErrorMessage(invalidFields);
        } else if (notFoundFields && notFoundFields.length > 0) {
            errorAndWarningMessageObj["warningMessage"] = this.prepareWarningMessage(notFoundFields);
        }
        return errorAndWarningMessageObj;
    }

    prepareErrorMessage(invalidFields: string[]) {
        let errorMessage = '';
        this.focusId = invalidFields[0];
        invalidFields.forEach(key => {
            let str = this.getVariMessage("ENTER_VALID_VARIABLE");
            if (key == 'fmePo') {
                errorMessage += this.getVariMessage("PLEASE_ENTER_VALID_PO_NUMBER_AND_LINE_AND_RELEASE_COMBINATION") + '\n';
            } else {
                errorMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
            }
        });
        return errorMessage;
    }

    prepareWarningMessage(notFoundFields: string[]): string {
        let warningMessage = '';
        let notFoundFieldLabels: string[] = [];
        this.focusId = notFoundFields[0];
        let fmePoIndex = notFoundFields.indexOf('fmePo');
        if (fmePoIndex > -1) {
            notFoundFields.splice(fmePoIndex, 1);
            notFoundFieldLabels.push('PO Number');
            notFoundFieldLabels.push('Line Number');
            notFoundFieldLabels.push('Release Number');
        }
        notFoundFields.forEach(key => {
            notFoundFieldLabels.push(this.getVariMessage(this.getDisplayLabel(key)));
        });
        warningMessage = prepareSingularMessage(notFoundFieldLabels, this.lang());
        return warningMessage;
    }

    getDisplayLabel(key: string): string {
        let displayLabelOfAllValidationRequiredField = this.getAllValidationRequiredFieldWithDisplayLabel();
        return displayLabelOfAllValidationRequiredField[key];
    }

    isUserAcceptedWarning(errorMessage: string, warningMessage: string): Promise<boolean> {
        if (!isNullOrEmpty(errorMessage)) {
            this.showErrorMessageForInvalidFields(errorMessage);
            return Promise.resolve(false);
        } else if (!isNullOrEmpty(warningMessage)) {
            return this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO, true).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    return Promise.resolve(true);
                } else {
                    this.doFocus();
                    return Promise.resolve(false);
                }
            });
        }
    }

    getAllValidationRequiredFieldWithDisplayLabel(): any {
        return {
            'fmeSummary':           'FME_SUMMARY',
            'fmePo':                'PO_NUMBER',
            'fmeSupplier':          'SUPPLIER',
            'siteCode':             'SITE_CODE',
            'fmePn':                'PART_NUMBER',
            'fmeProgramcode':       'PROGRAM_CODE',
            'fmeProject':           'PROJECT',
            'fmeContract':          'CONTRACT',
            'customerNumber':       'CUSTOMER',
            'owner':                'OWNER',
            'dueDate':              'DATE_DUE',
            'category':             'CATEGORY_CODE',
            'fmeDocumentCompleted': 'FMEA_DOCUMENT_COMPLETE',
            'customerName':         'CUSTOMER_NAME'
        };
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    updateCustomElementsValidations() {
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                const element = this.lookUpUIElementById.get(key);
                if (element.isCustomElement) {
                    if (element.isRequired != element.forceRequired) {
                        element.isRequired = element.forceRequired;
                        this.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    addDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => {
                let findFormParams = {
                    "appliesTo": "FME"
                };
                element.showFindForm(findFormParams, false, false, false, true);
            });
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow: DataSegmentFindFormEvent): void {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.showWarningMessage("DUPLICATE_DATA_SEGMENT_IN_TAB");
                } else {
                    let newElementToAdd = lodash.cloneDeep(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.updateFmeType(this);
                }
            }
        }
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let moduleFk = this.domain.getFmeType() ? this.domain.getFmeType().fmeTypePk : 0;
        let moduleRev = this.domain.getFmeType() ? this.domain.getFmeType().typeRev : 0;
        let moduleSn = 0;
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     moduleFk,
            "moduleRev":    moduleRev,
            "moduleSn":     moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "FME",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.failureModeEffectsService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i], false);
                            this.adminDrawerView.push(data.elements[i]);
                        }
                    }
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    protected isSegmentLabelEditAllowed(): boolean {
        return this.isFromUIConfig;
    }

    /**
     * Resets segmentLabelEditEnabled on all elements in the given views.
     * Called after processUILayoutString() because mergeUiLayout() may restore
     * a stale segmentLabelEditEnabled:true from saved layout JSON.
     */
    protected resetSegmentLabelEditEnabled(views: TipQaUiElement[][]): void {
        const allowed = this.isSegmentLabelEditAllowed();
        views.forEach(view => {
            if (view) {
                view.forEach(element => {
                    if (element.isCustomElement) {
                        element.segmentLabelEditEnabled = allowed;
                        if (!allowed) {
                            element.onSegmentLabelEdit = undefined;
                        }
                    }
                });
            }
        });
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(customElement: CustomElementDTO, isReadOnly: boolean): void {
        const elementToView: TipQaUiElement = customElement as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        if (this.isSegmentLabelEditAllowed()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.isCustomElementUpdated = true;
                this.updateFmeType(this);
            };
        }
        if (this.isFromUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateFmeType(this);
            };
        }
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSource = this.customElementData;
        elementToView.ngChangeEvent = this.dataModified.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoForm.bind(this);
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isReadOnly);
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    getAttachmentSettings(isReadOnly: boolean): any {
        let attachmentSetting = {
            "isViewOnly":          isReadOnly,
            "moduleType":          "FME",
            "canInsertAttachment": isReadOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    /**Get custom element data from DB */
    loadCustomElementsData(fmeRecord: ExtendedFmeRecord): Promise<any> | undefined {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (this.lookUpUIElementById.get(key).isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById.get(key).elementId);
                }
            }
        }

        if (fmeRecord && fmeRecord.fmesn && elementIdList.length > 0) {
            let params: FmeCustomDataGetRequestDTO = {
                "elementIdList": elementIdList,
                "fmesn":         fmeRecord.fmesn,
                "screenName":    this.name,
                "businessUnit":  fmeRecord.businessUnit
            };
            return firstValueFrom(this.failureModeEffectsService.getSavedCustomElementDataForFme( params )).then( data => {
                let message = data.message;
                if ( message ) {
                    this.showWarningMessage(message);
                } else {
                    if ( data.customElementsData ) {
                        this.assignCustomDataToElement( data.customElementsData );
                    }
                }
            } );
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb: FmeCustomData[], validationOnly?: boolean, moduleName?: string, isfromOtherModule?: boolean): any {
        let customElementData = this.customElementData;
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key of this.lookUpUIElementById.keys() ) {
                    const element = this.lookUpUIElementById.get(key);
                    if ( dataFromDb[i].elementId == element.elementId ) {
                        switch ( element.elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                                customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue? dataFromDb[i].textValue : this.lookUpUIElementById.get(dataFromDb[i].elementId).defaultSelectedOption;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    if (validationOnly) {
                                        customElementData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    } else {
                                        this.customElementMemoUpdating = true;
                                        if (isfromOtherModule) {
                                            this.getMemoTextByMtsnFromOtheModule(dataFromDb[i].textMtsn, moduleName).then(data => {
                                                element.memoTextOriginal = "";
                                                customElementData[dataFromDb[i].elementId] = data.text;
                                                this.customElementMemoUpdating = false;
                                            });
                                        } else {
                                            this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                                customElementData[ dataFromDb[i].elementId ] = data.text;
                                                element.memoTextOriginal = "";
                                                this.customElementMemoUpdating = false;
                                            });
                                        }
                                        element.textMtsn = dataFromDb[i].textMtsn;
                                    }
                                } else {
                                    customElementData[ dataFromDb[i].elementId ] = "";
                                    element.memoTextOriginal = "";
                                }
                                if (dataFromDb[i].attachmentGrp && element.attachmentSettings) {
                                    if ( !validationOnly ) {
                                        if (isfromOtherModule) {
                                            this.copyAttachmentFromSourceModuleToDestModule(moduleName as AttachmentModuleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                                "FME", this.userData.businessUnit).then(data => {
                                                element.attachmentSettings.attachmentGrp = data;
                                            });
                                        } else {
                                            element.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                        }
                                    }
                                } else if(element.attachmentSettings) {
                                    element.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                customElementData[ dataFromDb[i].elementId ] = frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                customElementData[ dataFromDb[i].elementId + 'ev2'] = frmtDateToDate( dataFromDb[i].startTime, true );
                                customElementData[ dataFromDb[i].elementId + 'ev3'] = frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    } else if(typeof element.elementId == "number" && customElementData[element.elementId] && !dataFromDb.find(item => item.elementId === element.elementId)) {
                        customElementData[element.elementId] = null;
                        if(element.attachmentSettings) {
                            element.attachmentSettings.attachmentGrp = 0;
                        }
                    }
                }
            }
        }

        return customElementData;
    }

    getMemoTextByMtsn( mtsn: number ) {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'FME',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.failureModeEffectsService.getMemoText( params )).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }

    // Return memotext for mtsn from other modules
    getMemoTextByMtsnFromOtheModule(mtsn: number, moduleName: string): Promise<MemoResponseDTO> {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   moduleName,
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.failureModeEffectsService.getMemoText( params )).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }



    updateRecordsToElementsRelation() {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let element of this.lookUpUIElementById.keys()) {
            if (this.lookUpUIElementById.get(element).isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = Number.parseInt(this.lookUpUIElementById.get(element).elementId + "");
                spec.isRequired = this.lookUpUIElementById.get(element).isRequired ? "T" : "F";
                spec.segmentLabel = this.lookUpUIElementById.get(element).segmentLabel;
                elementSpecData.push(spec);
            }
        }
        let moduleFk = this.domain.getFmeType() ? this.domain.getFmeType().fmeTypePk : 0;
        let moduleRev = this.domain.getFmeType() ? this.domain.getFmeType().typeRev : 0;
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          moduleFk,
                "moduleRev":         moduleRev,
                "moduleName":        "FME",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.failureModeEffectsService.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    /**Save custom element data in DB*/
    saveCustomElementsData (fmeRecord: ExtendedFmeRecord) {
        let dataToSave = this.createCustomElemenetDataDto();
        if (fmeRecord && fmeRecord.fmesn) {
            let params: FmeCustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "fmesn":              fmeRecord.fmesn,
                "screenName":         this.name
            };
            return firstValueFrom(this.failureModeEffectsService.saveCustomElementDataForFme(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                }
            });
        } else {
            return Promise.resolve([]);
        }

    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto (): CustomElementDataDTO[] {
        let customElementDataDTO: CustomElementDataDTO[] = [];
        if ( this.customElementData ) {
            for ( let key in this.customElementData ) {
                if ( key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if ( key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for ( let key in this.customElementData ) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {} as any;
                    data.elementId = parseInt(key);
                    data.guiElementsFk = this.lookUpUIElementById.get(data.elementId).guiElementsPk;
                    switch ( this.lookUpUIElementById.get(data.elementId).elementType ) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById.get(data.elementId).memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById.get(data.elementId).attachmentSettings && this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        case 'timeControlled':
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push( data );
                }
            }
        }
        return customElementDataDTO;
    }

    viewInfoDrilldown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType, drilldownValue2?: string) {
        this.domain.infoDrillDown.loadComponent()
            .then(component => {
                component.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    drilldownValue2: drilldownValue2,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    handleProcessValidationErrors(approvalOrLoginId: string, message: string): void {
        let errorAndWarningMessageObj = this.handleValidationErrors(message, false);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.domain.dispatchEvent(this.BROADCAST_MESSAGES.PROCESS_TO_NEXT_STATUS, {
                    "approvalOrLoginId":       approvalOrLoginId,
                    "userAcceptedAllWarnings": accept
                });
            }
        });
    }

    updateFmeType(self: any): void {
        // this is a placeholder method, the child class should implement this method
    }

    isEditingRecord(): boolean {
        return (this.domain.isFmeCreating || this.domain.isFmeUpdating);
    }

    isGoingToIdentificationToCreate(transitionInfo: StateTransitionInfo): boolean {
        return transitionInfo.goingToState.includes( "/app/failuremodeeffects/fmeidentification") && this.domain.isFmeCreating;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (transitionInfo) {
                    if (!this.isFromUIConfig && this.isEditingRecord() && !this.isGoingToIdentificationToCreate(transitionInfo)) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        doLogout = false;
                        this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        return false;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState);
                if ( ( this.name == 'fmeTaskPlan' || !transitionInfo.goingToState.includes( "/app/failuremodeeffects" ) || transitionInfo.goingToState.includes( "/app/failuremodeeffects/fmelist" ) )
                    && this.getRecordLockedInCurrentSession() ) {
                    this.unlockFme( this.getRecordLockedInCurrentSession() );
                }
                if (this.getRecordLockedInCurrentSession() && this.notificationService) {
                    this.unsubscribeFmeRecord();
                }
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.getCurrentRecordSn() ) {
                    this.unlockFme( this.getCurrentRecordSn() );
                }
                if (this.getCurrentRecordSn() && this.notificationService) {
                    this.unsubscribeFmeRecord();
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    //update selected row after unlock from another user.
    refreshSelectedRecord(): void {

        let self = this;
        this.domain.isRecordRefreshing = true;

        let params: FailureModeEffectsRequestDTO = {
            "businessUnit": self.userData.businessUnit,
            "fmesn":        this.domain.fmeData.fmeRecord.fmesn,
        };
        this.failureModeEffectsService.getFmeData( params )
            .subscribe(data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.fmeRecord ) {
                    this.setFmeDataInScreen(data);
                    this.domain.dispatchEvent(this.BROADCAST_MESSAGES.FME_RECORD_CHANGED);
                    this.domain.dispatchEvent("RECORD_REFRESHED");
                }
            });
    }

    override hasUnsavedChanges(): boolean {
        $log.info("FME hasUnsavedChanges called - isFmeCreating:", this.domain.isFmeCreating, "isFmeUpdating:", this.domain.isFmeUpdating);

        // Check if user is currently creating or updating a record
        if (this.domain.isFmeCreating || this.domain.isFmeUpdating) {
            $log.info("FME has unsaved changes - creating/updating flag is true");
            return true;
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking FME records on confirmed exit");
        if (this.domain.getFmeRecord()?.fmesn && this.domain.lockedSnInCurrentSession !== 0) {
            this.unlockFme(this.domain.getFmeRecord().fmesn, true);
        }
    }
}

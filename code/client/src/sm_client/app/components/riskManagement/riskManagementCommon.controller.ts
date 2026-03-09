import lodash from 'lodash';
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/customElementDataDTO.model";
import { CustomElementDTO } from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { ElementSpecificDataDTO } from "src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { RskCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskCustomDataGetRequestDTO.model";
import { RskCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskCustomDataSaveRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { listNullOrEmpty } from "../../utils/listUtils";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { firstValueFrom } from "../../utils/observableUtils";
import { generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import BaseComponentController, { AttachmentModuleName, CleanUpEvents, StateTransitionInfo } from "../baseComponent.controller";
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from "../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipZoomMemoFormComponent } from "../common/tipZoomMemoForm/tipZoomMemoForm.component";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import { TipQaUiElement, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { ExtendedRskRecord, RiskManagementDomain, RskData, RskDomainEvents } from "./riskManagement.domian";
import { RiskManagementService } from "./riskManagement.svc";
import $log from 'hlog'
import { RiskManagementRequestDTO } from "src/sm_client/app/common/dataservice/dto/riskManagementRequestDTO.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { PotentialAreasOfImpactRequestDTO } from "src/sm_client/app/common/dataservice/dto/potentialAreasOfImpactRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { RskListResultDTO } from "src/sm_client/app/common/dataservice/dto/rskListResultDTO.model";
import { RskTaskPlanListRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskTaskPlanListRequestDTO.model";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { RskCustomDataGetResponseDTO } from "src/sm_client/app/common/dataservice/dto/rskCustomDataGetResponseDTO.model";
import { RskCustomData } from "src/sm_client/app/common/dataservice/domain/rskCustomData.model";
import { prepareSingularMessage } from "../../utils/tipUtils";

export class RiskManagementCommonController extends BaseComponentController {
    rsksn: number;
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    focusId: string;
    isFromUIConfig: boolean;
    goingToStateWithoutSaving: string;
    customElementData: any;
    requireGroupForProcess: boolean;
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    dmWhereUsedDataChanged: boolean;
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    adminDrawerView: TipQaUiElement[];
    zoomElement: TipQaUiElement;
    zoomMemoForm: TipZoomMemoFormComponent;
    BROADCAST_MESSAGES: any = {
        "CREATE_RSK":            'RSK_RECORD_CREATE',
        "SAVE_RSK":              'RSK_RECORD_SAVE',
        "RSK_RECORD_CHANGED":    'RSK_RECORD_CHANGED',
        "MAKE_SCREEN_VIEW_ONLY": "MAKE_SCREEN_VIEW_ONLY"
    };
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    isRecordLockProcessing: boolean = false;

    constructor(public name: string, public domain: RiskManagementDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public riskManagementService: RiskManagementService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.angularDataService = tipSharedService.angularDataService;
        // Removed UI-Router reference - replaced with NavigationService
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.tipSharedService = tipSharedService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain.userHasEditAccess = lodash.get(this, 'userData.menuAccessMap.RSKfrmRskProcess1114.accessType') == 'E';
    }

    onInit(): void {
        super.onInit();
        this.activate();
        this.subscribeForRecordLockNotification();
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("rsksn")) {
            let rsksn = url.searchParams.get("rsksn");
            if (rsksn) {
                this.rsksn = Number.parseInt(rsksn);
            }
        } else {
            this.rsksn = this.navigationService.getCurrentParams().rsksn;
        }
    }

    doesUserHasEditMenuAccessOnScreen(): boolean {
        return true && this.domain.userHasEditAccess;
    }

    doFocus(): void {
        if (this.focusId) {
            setTimeout(() => {
                $('#' + this.focusId).trigger('focus');
                this.focusId = "";
            }, 0);
        }
    }

    getAllDateFieldsOfRskRecord(): string[] {
        return [ 'rskDateCreat', 'dateModified', 'dueDate', 'rskExtension', 'dateRiskCompleted',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

    /** formate Date field to save the record */
    formatDatesToString (rskRecord: ExtendedRskRecord): void {
        if (rskRecord) {
            let allDateFields = this.getAllDateFieldsOfRskRecord();
            allDateFields.forEach(dateField => {
                rskRecord[dateField] = rskRecord[dateField] ? dateToFrmtDateDetailed(rskRecord[dateField]) : null;
            });
        }
    }

    /** formate Date fields for UI */
    formatStringToDate (rskRecord : ExtendedRskRecord): void {
        if (rskRecord) {
            let allDateFields = this.getAllDateFieldsOfRskRecord();
            allDateFields.forEach(dateField => {
                rskRecord[dateField] = rskRecord[dateField] ? frmtDateToDate(rskRecord[dateField]) : null;
            });
        }
    }

    resetRskRecordTextAttachmentEditFlags(rskRecord: ExtendedRskRecord): void {
        let textAttachmentEditFlags: string[] = [ "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isRiskTextRevised",
            "isApprovalAttachmentRevised", "isClosureAttachmentRevised", "isProcessingAttachRevised", "isRiskAttachmentRevised" ];
        textAttachmentEditFlags.forEach(flagName => rskRecord[flagName] = 'F');
    }

    dataModified(lockRecord = true): void {
        this.domain.setIsRskUpdating(true);
        if (lockRecord && !this.domain.isRskCreating) {
            this.lockRskRecord(this.domain.getRskRecord().rsksn);
        }
    }

    isWebAdminAndFromUiConfig(): boolean {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    lockRskRecord(rsksn: number): Promise<RecordLockStatusDTO> {
        if(this.domain.lockedSnInCurrentSession!= rsksn && !this.isRecordLockProcessing) {
            this.isRecordLockProcessing = true;
            return this.lockRsk(rsksn).then((result)=>{
                this.isRecordLockProcessing = false;
                return result;
            })
        } else {
            return Promise.resolve(null);
        }
    }

    lockRsk ( lockSn: number ): Promise<any> {
        if (lockSn && this.getRecordLockedInCurrentSession() != lockSn) { // not need to lock record which is already locked in current session
            if (this.getRecordLockedInCurrentSession() > 0 ) { // if current session already locked some record and tries to lock anther one then will unlock the previous one
                this.unlockRsk(this.getRecordLockedInCurrentSession(), true);
            }
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "RSK",
            };

            return firstValueFrom(this.tipSharedService.angularDataService.lockRecord(params))
                .then(result => result.body)
                .then(data => {
                    this.handleRecordLockStatusResponse(data.lockStatus, lockSn, false);
                });
        } else {
            return Promise.resolve(false);
        }
    }

    unlockRsk ( lockSn: number, cleanup?: boolean ): void {
        if (lockSn != 0 && lockSn == this.getRecordLockedInCurrentSession()) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "RSK"
            };
            this.riskManagementService.unLockRecord( params, cleanup ).subscribe();
            this.resetRecordLockInformation();
        }
    }

    getRecordLockedInCurrentSession(): number {
        return this.domain.lockedSnInCurrentSession;
    }

    isCurrentRecordLockedByOther(): boolean {
        return this.domain.currentRecordLockedByOther;
    }

    isCurrentRecordLockedByCurrentSession(): boolean {
        return this.getRecordLockedInCurrentSession() > 0;
    }

    getRecordLockStatusMessage(): string {
        return this.domain.recordLockStatusMessage;
    }

    isCurrentRecordLocked(): boolean {
        return this.isCurrentRecordLockedByCurrentSession() || this.isCurrentRecordLockedByOther();
    }

    setRecordLockedByOther(recordLockStatus: any): void {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = true;
        if (!objectIsEmpty(recordLockStatus)) {
            this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), recordLockStatus);
        }
        this.makeScreenViewOnly();
    }

    resetRecordLockInformation(): void {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = "";
    }

    setRecordLockedInCurrentSession(sn: number, recordLockStatus: any): void {
        this.domain.lockedSnInCurrentSession = sn;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), recordLockStatus);
    }

    setCurrentRecord ( record ): Promise<any> {
        this.cleanUpForPreviousRecord();
        this.domain.selectedRskListRow = record;
        this.setOriginalCurrentRskRecord();
        this.domain.currentRskRecordIndex = this.domain.currentGridResults.indexOf(record);
        this.domain.setRskData({});
        return firstValueFrom(this.getRskData( record ))
            .then( data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.rskRecord ) {
                    this.setRskDataInScreen(data);
                    this.getPotentialAreasOfImpactList();
                    this.subscribeForRecordLockNotification();
                    this.domain.dispatchEvent( this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED );
                }
            } );
    }

    getRskData(record: ExtendedRskRecord) {
        let params: RiskManagementRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rsksn":        record.rsksn,
        };
        return this.riskManagementService.getRskData( params );
    }

    getRskAuxiliaryData (): void {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.riskManagementService.getRskAuxiliaryData(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.categoryList = data.categoryList ? data.categoryList : [];
                if (data.rskPwadmin) {
                    this.domain.rskPwadmin = data.rskPwadmin;
                }
            }
        });
    }

    getPotentialAreasOfImpactList(): void {
        let params: PotentialAreasOfImpactRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      "A",
            "rskType":      lodash.get(this.domain,"rskData.rskType.type", "")
        };
        this.angularDataService.getPotentialAreasOfImpactList( params )
            .subscribe( data => {
                $log.info( 'getPotentialAreasOfImpactList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.potentialAreasOfImpactList = lodash.sortBy(data.potentialAreasOfImpactList, [ 'potAreaOfImpactName' ]);
                }
            } );
    }

    setOriginalCurrentRskRecord(): void {
        let currentSelectedRow = lodash.cloneDeep(this.domain.selectedRskListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
    }

    cleanUpForPreviousRecord(): void {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockRsk(this.getRecordLockedInCurrentSession(), true);
        }
        this.unsubscribeRskRecord();
    }

    getDefaultContacts( rskRecord): void {
        if ( rskRecord && rskRecord.rskSupplier ) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     rskRecord.rskSupplier,
                "siteCode":     isNullOrEmpty( rskRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : rskRecord.siteCode,
                "businessUnit": rskRecord.businessUnit
            };
            this.riskManagementService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.showWarningMessage(this.warningMessage);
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

    checkRecordLockStatus(lockSn: number, showInfoMessageIfLockedByOther: boolean) {
        let previouslock = lodash.cloneDeep(this.domain.currentRecordLockedByOther);
        this.resetRecordLockInformation();
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "RSK"
        };
        return firstValueFrom(this.tipSharedService.angularDataService.recordLockStatus(params))
            .then(result => result.body)
            .then(data => {
                this.handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther, previouslock);
                return data;
            });
    }

    handleRecordLockStatusResponse(data: RecordLockStatusDTO, lockSn: number, showInfoMessageIfLockedByOther: boolean, previouslock?: boolean) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            if (showInfoMessageIfLockedByOther) {
                this.showWarningMessage(this.getRecordLockStatusMessage());
            }
        } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
            return this.handleRecordLockedByLoggedInUser(lockSn, data.lockedInOtherSession, data);
        } else {
            if(previouslock) {
                this.refreshSelectedRecord();
            }
            this.resetRecordLockInformation();
        }
    }

    handleRecordLockedByLoggedInUser(lockSn: number, lockedInOtherSession: string, recordLockStatus: RecordLockStatusDTO): Promise<any> {
        if (lockedInOtherSession === 'T') {
            return this.showMessageBox("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        return this.updateRskRecordLockWithNewSession("RSK", lockSn);
                    } else {
                        this.setRecordLockedByOther(recordLockStatus);
                    }
                });
        } else {
            this.setRecordLockedInCurrentSession(lockSn, recordLockStatus);
        }
        return Promise.resolve();
    }

    onNotificationArrived(data): void {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            this.showWarningMessage(this.getRecordLockStatusMessage());
        } else {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "RSK", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setRecordLockedByOther(data);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    updateRskRecordLockWithNewSession(moduleCode: string, lockSn: number) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };
        return firstValueFrom(this.riskManagementService.updateRecordLockWithNewSession(params))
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

    showWarningMessage(msgKey: string) {
        return this.showMessageBox(msgKey, MESSAGE_DIALOG_BOX.OK);
    }

    showMessageBox(message: string, option: any, preserveSpaces?: boolean) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option, undefined, undefined, preserveSpaces);
    }

    makeScreenViewOnly(): void {
        this.resetEditFlags();
        this.domain.setIsRskRecordViewOnly(true);
        this.domain.dispatchEvent(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY);
    }

    resetEditFlags(): void {
        this.domain.setIsRskCreating(false);
        this.domain.setIsRskUpdating(false);
        this.dmWhereUsedDataChanged = false;
    }

    /**Called when user click on Add Data segment from RSK Type setup*/
    addDataSegment(findFormComponent: DataSegmentFindFormComponent, fromEng?: boolean): void {
        let findFormParams = {
            "appliesTo": "RSK",
            "fromEngr":  fromEng
        };
        findFormComponent.showFindForm(findFormParams);
    }

    dataSegmentFindFormGridClickOK(selectedRows: DataSegmentFindFormEvent): void {
        let selectedElements = !listNullOrEmpty(selectedRows) ? selectedRows : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.showWarningMessage("DUPLICATE_DATA_SEGMENT_IN_TAB");
                } else {
                    let newElementToAdd: CustomElementDTO = lodash.cloneDeep(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.updateRskType();
                }
            }
        }
    }

    updateRskType (scope?: any) {
        //
    }

    updateCustomElementsValidations(): void {
        if (this.lookUpUIElementById) {
            for (let value of this.lookUpUIElementById.values()) {
                if (value.isCustomElement) {
                    if (value.isRequired != value.forceRequired) {
                        value.isRequired = value.forceRequired;
                        this.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(customElement: CustomElementDTO, isReadOnly: boolean): void {
        const elementToView: TipQaUiElement = customElement as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = customElement.isRequired === "T" ? true : false;
        elementToView.mruCapable = customElement.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (this.isFromUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateRskType();
            };
        }
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (let key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.dataSource = this.customElementData;
        elementToView.ngChangeEvent = this.tipUiDataModified.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoForm.bind(this);
        elementToView.bindValue = customElement.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if ((elementToView as any).maxLimitTc) {
            (elementToView as any).minLimitTc = (elementToView as any).minLimitTc ? (elementToView as any).minLimitTc : 0;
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

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    textAttachmentSegmentModified(attachmentGrp: number, element: TipQaUiElement) {
        element.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    tipUiDataModified(): void {
        // separate method because dataModified expect a boolean as first param and current tipui will always send an event in that place
        this.dataModified();
    }

    getAttachmentSettings(isReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          isReadOnly,
            "moduleType":          "RSK",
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

    /**Load custom element in screen */
    loadCustomElements() {
        let moduleFk = this.domain.getRskType()?.rskTypePk;
        let moduleRev = this.domain.getRskType()?.typeRev;
        let moduleSn = 0;
        let params : CustomElementGetRequestDTO = {
            "moduleFk":     moduleFk,
            "moduleRev":    moduleRev,
            "moduleSn":     moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "RSK",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.riskManagementService.getAllCustomElements(params)).then(data => {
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

    /**Get custom element data from DB */

    loadCustomElementsData(rskRecord) {
        let elementIdList: number[] = [];
        if (this.lookUpUIElementById) {
            for (let value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId as number);
                }
            }
        }

        if (rskRecord && rskRecord.rsksn && elementIdList.length > 0) {
            let params : RskCustomDataGetRequestDTO = {
                "elementIdList": elementIdList,
                "rsksn":         rskRecord.rsksn,
                "screenName":    this.name,
                "businessUnit":  rskRecord.businessUnit
            };
            return firstValueFrom(this.riskManagementService.getSavedCustomElementDataForRsk( params )).then( data => {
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
    assignCustomDataToElement ( dataFromDb: RskCustomData[], isFlowOver: boolean = false, isfromOtherModule?: boolean) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let value of this.lookUpUIElementById.values() ) {
                    if ( dataFromDb[i].elementId == value.elementId ) {
                        switch ( value.elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue? dataFromDb[i].textValue : this.lookUpUIElementById.get(dataFromDb[i].elementId).defaultSelectedOption;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    if(isFlowOver) {
                                        this.getMemoTextByMtsnForItemMaster( dataFromDb[i].textMtsn ).then( data => {
                                            this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                            value.memoTextOriginal = "";
                                        });
                                    } else {
                                        this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                            this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                            value.memoTextOriginal = "";
                                        });
                                    }
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if (dataFromDb[i].attachmentGrp && value.attachmentSettings) {
                                    if (isfromOtherModule) {
                                        this.copyAttachmentFromSourceModuleToDestModule("G" as AttachmentModuleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                            "RSK", this.userData.businessUnit).then(data => {
                                            value.attachmentSettings.attachmentGrp = data;
                                        });
                                    } else {
                                        value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                    }
                                } else if(value.attachmentSettings) {
                                    value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[ dataFromDb[i].elementId ] = frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    } else if(typeof value.elementId == "number" && this.customElementData[value.elementId] && !dataFromDb.find(item => item.elementId === value.elementId)) {
                        this.customElementData[value.elementId] = null;
                        if(value.attachmentSettings) {
                            value.attachmentSettings.attachmentGrp = 0;
                        }
                        if(value.elementType == "radiogroup") {
                            this.customElementData[ value.elementId ] = this.lookUpUIElementById.get(value.elementId).defaultSelectedOption;
                        }
                    }
                }
            }
        }
    }

    getMemoTextByMtsn(mtsn: number): Promise<any> {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'RSK',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.riskManagementService.getMemoText(params)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    getMemoTextByMtsnForItemMaster(mtsn: number): Promise<any> {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'G',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.riskManagementService.getMemoText(params)).then(data => {
            if (data) {
                return data;
            }
        });
    }

     /**Save custom element data in DB*/
     saveCustomElementsData(rskRecord: ExtendedRskRecord): Promise<[]> {
        let dataToSave: CustomElementDataDTO[] = this.createCustomElementDataDto();
        if (rskRecord && rskRecord.rsksn) {
            let params: RskCustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "rsksn":              rskRecord.rsksn,
                "screenName":         this.name
            };
            return firstValueFrom(this.riskManagementService.saveCustomElementDataForRsk(params)).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                }
                return [];
            });
        } else {
            return Promise.resolve([]);
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElementDataDto(): CustomElementDataDTO[] {
        let customElementDataDTO: CustomElementDataDTO[] = [];
        if (this.customElementData) {
            for (let key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for (let key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data: CustomElementDataDTO = {};
                    data.elementId =  parseInt(key);
                    const element = this.lookUpUIElementById.get(data.elementId);
                    data.guiElementsFk = element.guiElementsPk;
                    switch (element.elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (element.attachmentSettings && element.attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = element.attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData[key], true) : null;
                            break;
                        case 'timeControlled':
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    updateRecordsToElementsRelation(): void {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let element of this.lookUpUIElementById.keys()) {
            if (this.lookUpUIElementById.get(element).isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = Number.parseInt(this.lookUpUIElementById.get(element).elementId + "");
                spec.isRequired = this.lookUpUIElementById.get(element).isRequired ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        let moduleFk = this.domain.getRskType()?.rskTypePk;
        let moduleRev = this.domain.getRskType()?.typeRev;
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          moduleFk,
                "moduleRev":         moduleRev,
                "moduleName":        "RSK",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.riskManagementService.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }
    // #Record Lock

    shouldCheckRecordLockInThisScreen(): boolean {
        return this.name != 'riskmanagement' && this.getCurrentRecordSn() > 0;
    }

    shouldSubscribeToRecordLockForCurrentRecord(): boolean {
        return this.isCurrentRecordLockedByCurrentSession() || !this.isCurrentRecordLocked();
    }

    subscribeForRecordLockNotification(): void {
        if (this.shouldCheckRecordLockInThisScreen()) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.getCurrentRecordSn(), true)
                .then( () => {
                    if ( this.shouldSubscribeToRecordLockForCurrentRecord() ) {
                        this.subscribeRskRecord();
                    }
                });
        }
    }

    getSubscriptionTokenForCurrentRskRecord(rsksn?: number): string {
        if (!rsksn) {
            rsksn = this.getCurrentRecordSn();
        }
        return "RSK" + rsksn + this.userData.businessUnit;
    }

    getCurrentRecordSn(): number {
        return lodash.get(this, "domain.selectedRskListRow.rsksn", 0);
    }

    isScreenReadOnly(): boolean {
        return !this.doesUserHasEditMenuAccessOnScreen() || objectIsEmpty(this.domain.rskData) || this.domain.isRskRecordViewOnly();
    }

    unsubscribeRskRecord(): void {
        if (this.notificationService) {
            this.domain.subscribedRecords.forEach(rsksn => {
                this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentRskRecord(rsksn), this);
            });
        }
    }

    subscribeRskRecord(): void {
        if (this.notificationService) {
            this.unsubscribeRskRecord();
            this.manageSubscription(this.getSubscriptionTokenForCurrentRskRecord(), this, this.domain.topicSubscribers, this.notificationService);
            this.domain.subscribedRecords.push(this.getCurrentRecordSn());
        }
    }

    updateTaskPlanData (): void {
        let params: RskTaskPlanListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rsksn":        this.domain.headerInfo.rsksn
        };
        let self = this;
        this.riskManagementService.getRskTaskPlanList( params )
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if (data.message) {
                    self.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.headerInfo.taskPlanData = data.rskTaskPlanList ? data.rskTaskPlanList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1 ) : [];
                    self.domain.headerInfo.hasTaskPlan = self.domain.headerInfo.taskPlanData.length > 0;
                }
            } );
    }

    isGoingToIdentificationToCreate(goingToState: string): boolean {
        return goingToState.includes( "/app/riskmanagement/rskidentification") && this.domain.isRskCreating;
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo ): boolean {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                const goingToState = transitionInfo.goingToState
                if (transitionInfo) {
                    if (!this.isFromUIConfig && this.isEditingRecord() && !this.isGoingToIdentificationToCreate(goingToState)) {
                        this.goingToStateWithoutSaving = goingToState;
                        doLogout = false;
                        this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        return false;
                    }
                }
                super.cleanup();
                if ( ( this.name == 'rskTaskPlan' || !goingToState.includes( "/app/riskmanagement" ) || goingToState.includes( "/app/riskmanagement/rsklist" ) )
                    && this.getRecordLockedInCurrentSession() ) {
                    this.unlockRsk( this.getRecordLockedInCurrentSession() );
                }
                this.unsubscribeRskRecord();
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.getCurrentRecordSn() ) {
                    this.unlockRsk( this.getCurrentRecordSn() );
                }
                this.unsubscribeRskRecord();
                doLogout = false;
                break;
        }
        return true;
    }

    isEditingRecord(): boolean {
        return (this.domain.isRskCreating || this.domain.isRskUpdating);
    }

    saveDataCompleted(rskData: RskData, rskListRow: RskListResultDTO, insertNewRecord: boolean, unlock: boolean = true): void {
        this.resetEditFlags();
        if (unlock) {
            this.unlockRsk(this.domain.getRskRecord().rsksn, true);
        }
        if (!objectIsEmpty(rskData)) {
            this.setRskDataInScreen(rskData);
        }
        if (!objectIsEmpty(rskListRow)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(rskListRow);
            }
            this.updateSelectedListRow(rskListRow);
        }
    }

    setRskDataInScreen(rskData: RskData): void {
        if (rskData) {
            this.setRskAndRelatedData(rskData);
            this.domain.dispatchEvent("RSK_RECORD_CHANGED");
        } else {
            this.setRskDataInScreen(this.getEmptyRskData());
        }
    }

    setDomainRskDataAndRecord(rskData) {
        this.domain.setRskData(rskData);
        this.domain.setRskRecord({ ...this.domain.getRskRecord(), ...this.domain.getRskRecordAdditionalInfo() });
    }

    setRskAndRelatedData(rskData) {
        this.setDomainRskDataAndRecord(rskData);
        this.formatStringToDate(this.domain.getRskRecord());
        this.resetRskRecordTextAttachmentEditFlags(this.domain.getRskRecord());
        this.domain.setHeaderInfo(this.domain.getRskRecord());
        if (rskData.isRskViewOnly) {
            this.makeScreenViewOnly();
        }
    }

    getEmptyRskData(): RskData {
        return {
            "rskRecord":      {},
            "rskType":        {},
            "additionalInfo": {
                "partDescription": null
            },
            "isRskViewOnly": true
        };
    }

    updateSelectedListRow(rskListRow: RskListResultDTO): void {
        let selectedListRow: RskListResultDTO = this.domain.getSelectedListRow();
        if (objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, rskListRow);
        let matchFunction = (rskRec1: RskListResultDTO, rskRec2: RskListResultDTO) =>  rskRec1.rsksn == rskRec2.rsksn && rskRec1.businessUnit == rskRec2.businessUnit;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), rskListRow, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), rskListRow, matchFunction);
        this.domain.setSelectedListRow(selectedListRow);
        this.domain.setOriginalCurrentSelectedRow(selectedListRow);
    }

    findAndMergeRecordOnList(list: RskListResultDTO[], record: RskListResultDTO, match = (a: RskListResultDTO, b: RskListResultDTO) => false ): void {
        let item = list.find(element =>  match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    insertRecordIntoGrid(listRow): void {
        let originalGridList = this.getOriginalGridRecords();
        let gridListResult = this.getCurrentGridRecords();

        gridListResult.push(listRow);
        originalGridList.push(listRow);
        this.domain.currentRskRecordIndex = gridListResult.length - 1;
        this.domain.setSelectedListRow(listRow);
    }

    getCurrentGridRecords(): RskListResultDTO[] {
        if (!this.domain.currentGridResults) {
            this.domain.currentGridResults = [];
        }
        return this.domain.currentGridResults;
    }

    getOriginalGridRecords(): RskListResultDTO[] {
        if (!this.domain.originalRskGridData) {
            this.domain.originalRskGridData = [];
        }
        return this.domain.originalRskGridData;
    }

    setCurrentGridRecords(recordList: RskListResultDTO[]): void {
        this.domain.currentGridResults = recordList;
    }

    isViewOnlyUIConfig(): boolean {
        return lodash.get(this, 'userData.menuAccessMap.RSKfrmRskType1124.accessType', null) != 'E';
    }

    getListQueryConditions(): string {
        return lodash.get(this, "domain.query.conditions", null);
    }

    handleProcessValidationErrors(message: string): void {
        let errorAndWarningMessageObj = this.handleValidationErrors(message, true);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];

        this.isUserAcceptedWarning(errorMessage, null); // only show prevent messages
    }

    handleValidationErrors(message: string, ignoreUiElements?: boolean): any {
        let notFoundFields: string[] = [];
        let invalidFields: string[] = [];
        let errors = JSON.parse(message);

        Object.keys(errors).forEach(key => {
            if (errors[key] == 'V' || errors[key] == 'N') {
                if (!ignoreUiElements && this.lookUpUIElementById.get(key)) {
                    this.lookUpUIElementById.get(key).drawRedBorder = true;
                }
                invalidFields.push(key);
            } else {
                notFoundFields.push(key);
            }
        });
        return this.getPreventOrWarningMessages(invalidFields, notFoundFields);
    }

    isUserAcceptedWarning(errorMessage: string, warningMessage: string, doNotFocus?: boolean): Promise<boolean> {
        if (!isNullOrEmpty(errorMessage)) {
            return this.showErrorMessageForInvalidFields(errorMessage, doNotFocus).then(() => {
                return Promise.resolve(false);
            });
        } else if (!isNullOrEmpty(warningMessage)) {
            return this.showMessageBox(warningMessage, MESSAGE_DIALOG_BOX.YESNO, true).then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    return Promise.resolve(true);
                } else {
                    if (!doNotFocus) {
                        this.doFocus();
                    }
                    return Promise.resolve(false);
                }
            });
        }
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

    prepareWarningMessage(notFoundFields: string[]): string {
        let warningMessage = '';
        let notFoundFieldLabels: string[] = [];
        this.focusId = notFoundFields[0];
        let rskPoIndex = notFoundFields.indexOf('rskPo');
        if (rskPoIndex > -1) {
            notFoundFields.splice(rskPoIndex, 1);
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

    validateRequiredCustomFields(viewList: string[] = []): boolean {
        let isValid = true;
        let invalidCustomElements: string[] = [];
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

    getInvalidCustomElements(viewName: string, invalidCustomElements: string[]): void {
        this[viewName].forEach(element => {
            if (!this.isElementValid(element)) {
                invalidCustomElements.push(element.label);
            }
        });
    }

    isElementValid(element: TipQaUiElement): boolean {
        let isValid: boolean = true;
        if (element.isCustomElement && element.isRequired  && isNullOrEmpty(this.customElementData[element.bindValue])) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.focusId = "" + element.id;
            isValid = false;
        }
        return isValid;
    }

    prepareErrorMessageForCustomElements(invalidCustomElements: string[]): string {
        let errorMessage = '';
        invalidCustomElements.forEach(key => {
            let str = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD");
            errorMessage += str.replace("%1%", this.getVariMessage(key)) + '\n';
        });
        return errorMessage;
    }

    showErrorMessageForInvalidFields(errorMessage: string, doNotFocus?: boolean): Promise<void> {
        return this.showWarningMessage(errorMessage).then(() => {
            if (!doNotFocus) {
                this.doFocus();
            }
        });
    }

    getDisplayLabel(key: string): void {
        let displayLabelOfAllValidationRequiredField = this.getAllValidationRequiredFieldWithDisplayLabel();
        return displayLabelOfAllValidationRequiredField[key];
    }

    getAllValidationRequiredFieldWithDisplayLabel(): any {
        return {
            'rskSummary':           'RSK_SUMMARY',
            'rskPo':                'PO_NUMBER',
            'rskSupplier':          'SUPPLIER',
            'siteCode':             'SITE_CODE',
            'rskPn':                'PART_NUMBER',
            'rskProgramcode':       'PROGRAM_CODE',
            'rskProject':           'PROJECT',
            'rskContract':          'CONTRACT',
            'customerNumber':       'CUSTOMER',
            'customerName':         'CUSTOMER_NAME',
            'owner':                'OWNER',
            'dueDate':              'DATE_DUE',
            'category':             'CATEGORY_CODE',
            'riskAssessmentLevel':  'RISK_ASSESSMENT_LEVEL',
            'rskDocumentCompleted': 'RSKP_DOCUMENT_COMPLETE'
        };
    }

    prepareErrorMessage(invalidFields: string[]): string {
        let errorMessage = '';
        this.focusId = invalidFields[0];
        invalidFields.forEach(key => {
            let str = this.getVariMessage("ENTER_VALID_VARIABLE");
            if (key == 'rskPo') {
                errorMessage += this.getVariMessage("PLEASE_ENTER_VALID_PO_NUMBER_AND_LINE_AND_RELEASE_COMBINATION") + '\n';
            } else {
                errorMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
            }
        });
        return errorMessage;
    }

    navigateToTabBasedOnStatus(): void {
        if (this.getRskRecordToRead().rskStatus == "WA") {
            this.navigateToApproval();
        } else if (this.getRskRecordToRead().rskStatus == "WCL") {
            this.navigateToClosure();
        }
    }

    getRskRecordToRead(): ExtendedRskRecord {
        let rskRecord: ExtendedRskRecord = lodash.cloneDeep(this.domain.getRskRecord());
        if(objectIsEmpty(rskRecord)) {
            rskRecord = {};
        }
        return rskRecord;
    }

    navigateToIdentification (stateParams = {}, alternateBroadcastMessage: RskDomainEvents = null): void {
        if (objectIsEmpty(stateParams) && this.navigationService.getCurrentState().name.includes('/app/riskmanagement/rskidentification')) {
            if (alternateBroadcastMessage) {
                this.domain.dispatchEvent( alternateBroadcastMessage );
            }
        } else {
            this.navigate(['/app/riskmanagement/rskidentification'], { queryParams: stateParams  });
        }
    }

    navigateToProcessing(): void {
        this.navigate(['/app/riskmanagement/rskprocessing']);
    }

    navigateToApproval(): void {
        this.navigate(['/app/riskmanagement/rskapprovals']);
    }

    navigateToClosure(): void {
        this.navigate(['/app/riskmanagement/rskclosure']);
    }

    drilldownRevisedBy(): void {
        if (!this.isFromUIConfig) {
            this.viewInfoDrilldown(this.domain.getRskRecord().whoModified, this.lang().REVISED_BY, INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    drilldownAssignedTo(): void {
        this.viewInfoDrilldown(this.domain.headerInfo.rskWhoResp, this.lang().ASSIGNED_TO, INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewDeptDrillDown(drilldownValue: string, caption: string){
        this.viewInfoDrilldown(drilldownValue, caption, INFO_DRILLDOWN_TYPE.DEPARTMENT);
    }

    viewInfoDrilldown(drilldownValue: string, caption: string, drilldownType?: INFO_DRILLDOWN_TYPE): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(drilldownValue, caption, drilldownType ?? INFO_DRILLDOWN_TYPE.ASSIGNTO);
        });
    }

    //update selected row after unlock from another user.
    refreshSelectedRecord(): void {

        let self = this;
        this.domain.isRecordRefreshing = true;

        let request: RiskManagementRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rsksn":        this.domain.rskData.rskRecord.rsksn,
        };

        this.riskManagementService.getRskData(request)
            .subscribe(data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.rskRecord ) {
                    this.setRskDataInScreen(data);
                    this.getPotentialAreasOfImpactList();
                    this.domain.dispatchEvent( this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED );
                    this.domain.dispatchEvent("RECORD_REFRESHED");
                }
            });

    }

    override hasUnsavedChanges(): boolean {
        $log.info("RSK hasUnsavedChanges called - isRskCreating:", this.domain.isRskCreating, "isRskUpdating:", this.domain.isRskUpdating);

        // Check if user is currently creating or updating a record
        if (this.domain.isRskCreating || this.domain.isRskUpdating) {
            $log.info("RSK has unsaved changes - creating/updating flag is true");
            return true;
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking RSK records on confirmed exit");
        // Unlock the current record if it exists and is locked in current session
        if (this.getRecordLockedInCurrentSession() && this.getRecordLockedInCurrentSession() !== 0) {
            this.unlockRsk(this.getRecordLockedInCurrentSession(), true);
        }
    }
}

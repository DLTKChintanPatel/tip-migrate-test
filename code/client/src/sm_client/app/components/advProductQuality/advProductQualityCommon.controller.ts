import { UIRouter } from "@uirouter/core";
import lodash from "lodash";
import $log from 'hlog'
import DataService from "../../common/dataservice/dataService";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { objectIsEmpty } from "../../utils/objectUtils";
import { generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../baseComponent.controller";
import { DataSegmentFindFormComponent } from "../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { AdvProductQualityDomain, ApqData, ApqDateTypeKeys, APQDomainEvents, ExtendedApqRecord } from "./advProductQuality.domain";
import { AdvProductQualityService } from "./advProductQuality.svc";
import { AdvProductQualityRequestDTO } from "../../common/dataservice/dto/advProductQualityRequestDTO.model";
import { CustomElementGetRequestDTO } from "../../common/dataservice/dto/customElementGetRequestDTO.model";
import { ApqCustomDataGetRequestDTO } from "../../common/dataservice/dto/apqCustomDataGetRequestDTO.model";
import { MemoRequestDTO } from "../../common/dataservice/dto/memoRequestDTO.model";
import { ApqCustomDataSaveRequestDTO } from "../../common/dataservice/dto/apqCustomDataSaveRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { CustomElementDTO } from "../../common/dataservice/dto/customElementDTO.model";
import { TipQaUiElement } from "../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipAttachmentSettings } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import dxDataGrid from "devextreme/ui/data_grid";
import { ApqListResultDTO } from "../../common/dataservice/dto/apqListResultDTO.model";
import { PickKeysByType } from "../../types/utils";
import { RecordLockingRequestDTO } from "../../common/dataservice/dto/recordLockingRequestDTO.model";
import { RecordLockStatusDTO } from "../../common/dataservice/dto/recordLockStatusDTO.model";

export class AdvProductQualityCommonController extends BaseComponentController {
    focusId: string;
    isFromUIConfig: boolean;
    lookUpUIElementById: any;
    adminDrawerView: any[];
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    customElementData: any;
    goingToStateWithoutSaving: string;
    constructor(public name: string, public dataService: DataService, public uiRouter: UIRouter,
        public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public advProductQualityService: AdvProductQualityService) {
        super(name, dataService, uiRouter, domain, tipSharedService);

        this.domain.userHasEditAccess = lodash.get(this, 'userData.menuAccessMap.APQfrmApqProcess1075.accessType') == 'E';
    }

    onInit(): void {
        super.onInit();
        this.subscribeForRecordLockNotification();
    }

    makeScreenViewOnly() {
        this.resetEditFlags();
        this.domain.setIsApqRecordViewOnly(true);
        this.domain.dispatchEvent("MAKE_SCREEN_VIEW_ONLY");
    }

    setScreenViewOnly(value: boolean) {
        // this is a placeholder method, the child class should implement this method
    }

    updateApqType(self: any) {
        // this is a placeholder method, the child class should implement this method
    }

    cleanUpForPreviousRecord() {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockApq(this.getRecordLockedInCurrentSession(), true);
        }
        this.unsubscribeApqRecord();
    }

    setCurrentRecord(record: ApqListResultDTO, changeSelectedRow?: Function) {
        this.cleanUpForPreviousRecord();
        this.domain.selectedApqListRow = record;
        this.setOriginalCurrentApqRecord();
        this.domain.currentApqRecordIndex = this.domain.currentGridResults.indexOf(record);
        this.domain.setApqData({});
        if (changeSelectedRow) {
            changeSelectedRow(false);
        }
        return this.getApqData(record)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.apqRecord) {
                    this.setApqDataInScreen(data);
                    this.domain.dispatchEvent("APQ_RECORD_CHANGED");
                }
            });
    }

    navigateToIdentification(stateParams = {}, alternateBroadcastMessage: APQDomainEvents = null) {
        if (objectIsEmpty(stateParams) && this.uiRouter.globals.current.name.includes('app.advproductquality.apqidentification')) {
            if (alternateBroadcastMessage) {
                this.domain.dispatchEvent(alternateBroadcastMessage);
            }
        } else {
            this.uiRouter.stateService.go('app.advproductquality.apqidentification', stateParams);
        }
    }

    navigateToProcessing() {
        this.uiRouter.stateService.go('app.advproductquality.apqprocessing');
    }

    navigateToApproval() {
        this.uiRouter.stateService.go('app.advproductquality.apqapprovals');
    }

    navigateToClosure() {
        this.uiRouter.stateService.go('app.advproductquality.apqclosure');
    }

    setApqDataInScreen(apqData: ApqData) {
        if (apqData) {
            this.domain.setApqData(apqData);
            this.domain.setApqRecord({ ...this.domain.getApqRecord(), ...this.domain.getApqRecordAdditionalInfo() });
            this.formatStringToDate(this.domain.getApqRecord());
            this.resetApqRecordTextAttachmentEditFlags(this.domain.getApqRecord());
            this.domain.setHeaderInfo(this.domain.getApqRecord());
            if (apqData.isApqViewOnly) {
                this.makeScreenViewOnly();
            }
            this.domain.dispatchEvent("APQ_RECORD_CHANGED");
        } else {
            this.setApqDataInScreen(this.getEmptyApqData());
        }
    }

    getEmptyApqData(): ApqData {
        return {
            "apqRecord": {},
            "apqType": {},
            "additionalInfo": {
                "partDescription": null
            },
            "isApqViewOnly": true
        };
    }

    getAllDateFieldsOfApqRecord(): ApqDateTypeKeys[] {
        return ['apqDateCreat', 'dateModified', 'dueDate', 'apqExtension', 'dateRiskCompleted',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate'];
    }

    /** format Date field to save the record */
    formatDatesToString(apqRecord: ExtendedApqRecord) {
        if (apqRecord) {
            let allDateFields = this.getAllDateFieldsOfApqRecord();
            allDateFields.forEach((dateField: ApqDateTypeKeys) => {
                apqRecord[dateField] = apqRecord[dateField] ? dateToFrmtDateDetailedWithoutAmPm(apqRecord[dateField]) : null;
            });
        }
    }

    /** format Date fields for UI */
    formatStringToDate(apqRecord: ExtendedApqRecord) {
        if (apqRecord) {
            let allDateFields = this.getAllDateFieldsOfApqRecord();
            allDateFields.forEach(dateField => {
                apqRecord[dateField] = apqRecord[dateField] ? frmtDateToDate(apqRecord[dateField]) : null;
            });
        }
    }

    resetApqRecordTextAttachmentEditFlags(apqRecord: ExtendedApqRecord) {
        let textAttachmentEditFlags: (keyof PickKeysByType<ExtendedApqRecord, string>)[] = ["isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isRiskTextRevised",
            "isApprovalAttachmentRevised", "isClosureAttachmentRevised", "isProcessingAttachRevised", "isRiskAttachmentRevised"];
        textAttachmentEditFlags.forEach(flagName => apqRecord[flagName] = 'F');
    }

    getApqData(record: ApqListResultDTO) {
        let params: AdvProductQualityRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "apqsn": record.apqsn,
        };
        return this.advProductQualityService.getApqData(params).toPromise();
    }

    setOriginalCurrentApqRecord() {
        let currentSelectedRow = lodash.cloneDeep(this.domain.selectedApqListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
    }

    doFocus() {
        if (this.focusId) {
            $('#' + this.focusId).trigger('focus');
            this.focusId = "";
        }
    }

    scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            dataGrid.pageIndex(pageIndex);
        }
    }

    dataModified(lockRecord = true) {
        this.domain.setIsApqUpdating(true);
        if (lockRecord && !this.domain.isApqCreating) {
            this.lockApq(this.domain.getApqRecord().apqsn);
        }
    }

    showWarningMessage(msgKey: string) {
        return this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showMessageBox(message: string, option) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    /**Called when user click on Add Data segment from APQ Type setup*/
    addDataSegment(findFormComponent: DataSegmentFindFormComponent) {
        let findFormParams = {
            "appliesTo": "APQ"
        };
        findFormComponent.showFindForm(findFormParams);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow: CustomElementDTO[]) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.showWarningMessage("DUPLICATE_DATA_SEGMENT_IN_TAB");
                } else {
                    let newElementToAdd = lodash.cloneDeep(selectedElements[i]) as any;
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.updateApqType(this);
                }
            }
        }
    }
    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView, isReadOnly) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (this.isFromUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateApqType(this);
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
        elementToView.ngChangeEventName = "dataModified";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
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
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }
    }

    getAttachmentSettings(isReadOnly: boolean) {
        let attachmentSetting: TipAttachmentSettings = {
            "isViewOnly": isReadOnly,
            "moduleType": "APQ",
            "canInsertAttachment": isReadOnly,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    updateCustomElementsValidations() {
        if (this.lookUpUIElementById) {
            for (let key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key].isCustomElement) {
                    if (this.lookUpUIElementById[key].isRequired != this.lookUpUIElementById[key].forceRequired) {
                        this.lookUpUIElementById[key].isRequired = this.lookUpUIElementById[key].forceRequired;
                        this.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    /**Load custom element in screen */
    loadCustomElements() {
        let moduleFk = this.domain.getApqType() ? this.domain.getApqType().apqTypePk : 0;
        let moduleRev = this.domain.getApqType() ? this.domain.getApqType().typeRev : 0;
        let moduleSn = 0;
        let params: CustomElementGetRequestDTO = {
            "moduleFk": moduleFk,
            "moduleRev": moduleRev,
            "moduleSn": moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName": "APQ",
            "screenName": this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.advProductQualityService.getAllCustomElements(params).toPromise().then(data => {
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
    loadCustomElementsData(apqRecord) {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (let key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById[key].elementId);
                }
            }
        }

        if (apqRecord && apqRecord.apqsn && elementIdList.length > 0) {
            let params: ApqCustomDataGetRequestDTO = {
                "elementIdList": elementIdList,
                "apqsn": apqRecord.apqsn,
                "screenName": this.name,
                "businessUnit": apqRecord.businessUnit
            };
            return this.advProductQualityService.getSavedCustomElementDataForApq(params).toPromise().then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
            });
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb) {
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let key in this.lookUpUIElementById) {
                    if (dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId) {
                        switch (this.lookUpUIElementById[key].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementData[dataFromDb[i].elementId] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = lodash.cloneDeep(this.customElementData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[dataFromDb[i].elementId] = dateToFrmtDateDetailedWithoutAmPm(dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementData[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    getMemoTextByMtsn(mtsn: number) {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType": 'APQ',
            "rStatus": 'A',
            "mtsn": mtsn
        };
        return this.advProductQualityService.getMemoText(params).toPromise().then(data => {
            if (data) {
                return data;
            }
        });
    }

    /**Save custom element data in DB*/
    saveCustomElementsData(apqRecord) {
        let dataToSave = this.createCustomElemenetDataDto();
        return new Promise((resolve, reject) => {
            if (apqRecord && apqRecord.apqsn) {
                let params: ApqCustomDataSaveRequestDTO = {
                    "customElementsData": dataToSave,
                    "loginId": this.userData.loginId,
                    "businessUnit": this.userData.businessUnit,
                    "apqsn": apqRecord.apqsn,
                    "screenName": this.name
                };
                this.advProductQualityService.saveCustomElementDataForApq(params).subscribe(data => {
                    let message = data.message;
                    if (message) {
                        this.showWarningMessage(message);
                    }
                    resolve([]);
                });
            } else {
                resolve([]);
            }
        });
    }

    /**Creat custom element data dto for save request*/
    createCustomElemenetDataDto() {
        let customElementDataDTO = [];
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
                    let data: any = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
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

    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec: any = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        let moduleFk = this.domain.getApqType() ? this.domain.getApqType().apqTypePk : 0;
        let moduleRev = this.domain.getApqType() ? this.domain.getApqType().typeRev : 0;
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk": moduleFk,
                "moduleRev": moduleRev,
                "moduleName": "APQ",
                "loginId": this.userData.loginId,
                "elementSpecData": elementSpecData,
                "screenName": this.name,
                "businessUnit": this.userData.businessUnit
            };
            this.advProductQualityService.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    lockApq(lockSn) {
        if (lockSn && this.getRecordLockedInCurrentSession() != lockSn) { // not need to lock record which is already locked in current session
            if (this.getRecordLockedInCurrentSession() > 0) { // if current session already locked some record and tries to lock anther one then will unlock the previous one
                const cleanUpPromise = this.unlockApq(this.getRecordLockedInCurrentSession(), true);
            }
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId": this.userData.loginId,
                "lockSN": lockSn,
                "moduleCode": "APQ",
            };

            return this.tipSharedService.angularDataService.lockRecord(params).toPromise()
                .then(result => result.body)
                .then(data => {
                    this.handleRecordLockStatusResponse(data.lockStatus, lockSn, false);
                });
        } else {
            return Promise.resolve(false);
        }
    }

    unlockApq(lockSn: number, cleanup?: boolean) {
        if (lockSn != 0 && lockSn == this.getRecordLockedInCurrentSession()) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId": this.userData.loginId,
                "lockSN": lockSn,
                "moduleCode": "APQ"
            };
            this.tipSharedService.angularDataService.unLockRecord(params, cleanup);
            this.resetRecordLockInformation();
        }
    }

    shouldCheckRecordLockInThisScreen() {
        return this.name != 'advproductquality' && this.getCurrentRecordSn() > 0;
    }

    shouldSubscribeToRecordLockForCurrentRecord() {
        return this.isCurrentRecordLockedByCurrentSession() || !this.isCurrentRecordLocked();
    }

    subscribeForRecordLockNotification() {
        if (this.shouldCheckRecordLockInThisScreen()) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.getCurrentRecordSn(), true)
                .then(() => {
                    if (this.shouldSubscribeToRecordLockForCurrentRecord()) {
                        this.subscribeApqRecord();
                    }
                });
        }
    }

    getRecordLockedInCurrentSession() {
        return this.domain.lockedSnInCurrentSession;
    }

    isCurrentRecordLockedByOther() {
        return this.domain.currentRecordLockedByOther;
    }

    isCurrentRecordLockedByCurrentSession() {
        return this.getRecordLockedInCurrentSession() > 0;
    }

    getRecordLockStatusMessage() {
        return this.domain.recordLockStatusMessage;
    }

    checkRecordLockStatus(lockSn: number, showInfoMessageIfLockedByOther: boolean) {
        this.resetRecordLockInformation();
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "lockSN": lockSn,
            "moduleCode": "APQ"
        };
        return this.tipSharedService.angularDataService.recordLockStatus(params).toPromise()
            .then(result => result.body)
            .then(data => {
                this.handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther);
            });
    }

    handleRecordLockStatusResponse(data: RecordLockStatusDTO, lockSn: number, showInfoMessageIfLockedByOther: boolean) {
        if (data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            if (showInfoMessageIfLockedByOther) {
                this.showWarningMessage(this.getRecordLockStatusMessage());
            }
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            return this.handleRecordLockedByLoggedInUser(lockSn, data.lockedInOtherSession, data);
        } else {
            this.resetRecordLockInformation();
        }
    }

    handleRecordLockedByLoggedInUser(lockSn: number, lockedInOtherSession: string, recordLockStatus: RecordLockStatusDTO) {
        if (lockedInOtherSession === 'T') {
            return this.showMessageBox("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return this.updateRecordLockWithNewSession("APQ", lockSn);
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
        let params:RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "lockSN": lockSn,
            "moduleCode": moduleCode
        };
        return this.tipSharedService.angularDataService.updateRecordLockWithNewSession(params).toPromise()
            .then(result => result.body)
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

    isCurrentRecordLocked() {
        return this.isCurrentRecordLockedByCurrentSession() || this.isCurrentRecordLockedByOther();
    }

    setRecordLockedByOther(recordLockStatus) {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = true;
        if (!objectIsEmpty(recordLockStatus)) {
            this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, recordLockStatus);
        }
        this.makeScreenViewOnly();
    }

    resetRecordLockInformation() {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = "";
    }

    setRecordLockedInCurrentSession(sn: number, recordLockStatus) {
        this.domain.lockedSnInCurrentSession = sn;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, recordLockStatus);
    }

    isScreenReadOnly() {
        return !this.doesUserHasEditMenuAccessOnScreen() || objectIsEmpty(this.domain.apqData) || this.domain.isApqRecordViewOnly();
    }

    doesUserHasEditMenuAccessOnScreen() {
        return true && this.domain.userHasEditAccess;
    }

    getSubscriptionTokenForCurrentApqRecord(apqsn?) {
        if (!apqsn) {
            apqsn = this.getCurrentRecordSn();
        }
        return "APQ" + apqsn + this.userData.businessUnit;
    }

    getCurrentRecordSn() {
        return lodash.get(this, "domain.selectedApqListRow.apqsn", 0);
    }

    unsubscribeApqRecord() {
        if (this.notificationService) {
            this.domain.subscribedRecords.forEach(apqsn => {
                this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentApqRecord(apqsn), this);
            });
        }
    }

    subscribeApqRecord() {
        if (this.notificationService) {
            this.unsubscribeApqRecord(); // to make sure only one subscription at a time
            this.notificationService.subscribe(this.getSubscriptionTokenForCurrentApqRecord(), this);
            this.domain.subscribedRecords.push(this.getCurrentRecordSn());
        }
    }

    onNotificationArrived(data) {
        if (data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            this.setRecordLockedByOther(data);
            this.showWarningMessage(this.getRecordLockStatusMessage());
        } else {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "APQ", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService": this.tipSharedService.messageDialogBoxService,
                "handleLockInSameSession": () => {
                    this.setRecordLockedInCurrentSession(data.lockSn, data);
                },
                "handleLockInOtherSession": () => {
                    this.setRecordLockedByOther(data);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    resetEditFlags() {
        this.domain.setIsApqCreating(false);
        this.domain.setIsApqUpdating(false);
    }

    isEditingRecord() {
        return (this.domain.isApqCreating || this.domain.isApqUpdating);
    }

    isGoingToIdentificationToCreate(goingToState) {
        return goingToState.includes("app.advproductquality.apqidentification") && this.domain.isApqCreating;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                const goingToState = transitionInfo.goingToState
                if (transitionInfo) {
                    if (!this.isFromUIConfig && this.isEditingRecord() && !this.isGoingToIdentificationToCreate(goingToState)) {
                        this.goingToStateWithoutSaving = goingToState;
                        doLogout = false;
                        if (this.name != "advproductquality") {
                            this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        }
                        return false;
                    }
                }
                super.cleanup(eventType, transitionInfo);
                $log.info("goingtostate=", goingToState);
                if ((this.name == 'apqTaskPlan' || !goingToState.includes("app.advproductquality") || goingToState.includes("app.advproductquality.apqlist"))
                    && this.getRecordLockedInCurrentSession()) {
                    this.unlockApq(this.getRecordLockedInCurrentSession());
                }
                if (this.getRecordLockedInCurrentSession() && this.notificationService) {
                    this.unsubscribeApqRecord();
                }
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                super.cleanup();
                if (this.getCurrentRecordSn()) {
                    this.unlockApq(this.getCurrentRecordSn());
                }
                if (this.getCurrentRecordSn() && this.notificationService) {
                    this.unsubscribeApqRecord();
                }
                doLogout = false;
                break;
        }
        return true;
    }
}
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import lodash from "lodash";
import $log from 'hlog'
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { NotificationService } from "../../common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { isNullOrEmpty, objectIsEmpty } from "../../utils/objectUtils";
import { generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import BaseComponentController, { AttachmentModuleName, CleanUpEvents, StateTransitionInfo } from "../baseComponent.controller";
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from "../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { AdvProductQualityDomain, ApqData, ApqDateTypeKeys, APQDomainEvents, ExtendedApqRecord } from "./advProductQuality.domain";
import { AdvProductQualityService } from "./advProductQuality.svc";
import { AdvProductQualityRequestDTO } from "src/sm_client/app/common/dataservice/dto/advProductQualityRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { ApqCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqCustomDataGetRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ApqCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqCustomDataSaveRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { CustomElementDTO } from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import { TipQaUiElement, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import dxDataGrid from "devextreme/ui/data_grid";
import { ApqListResultDTO } from "src/sm_client/app/common/dataservice/dto/apqListResultDTO.model";
import { PickKeysByType } from 'src/sm_client/app/utils/utilTypes';
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";
import { ElementSpecificDataDTO } from "src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model";
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { ApqCustomData } from "src/sm_client/app/common/dataservice/domain/apqCustomData.model";
import { CustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/customElementDataDTO.model";
import { ApqTypeHist } from "src/sm_client/app/common/dataservice/domain/apqTypeHist.model";
import { ApqTypeDomain } from "./apqAdministration/moduleSetup/apqType/apqType.domain";
import { prepareSingularMessage } from 'src/sm_client/app/utils/tipUtils';
import { signal } from '@angular/core';

type ApqValidationError = {
    [key: string]: string
}

export class AdvProductQualityCommonController extends BaseComponentController {
    // Override lang from base class to avoid linkedSignal injection context issues in all APQ components
    override readonly lang = signal<any>({});

    focusId: string;
    isFromUIConfig: boolean;
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    adminDrawerView = signal<TipQaUiElement[]>([]);
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    dmWhereUsedDataChanged: boolean;
    // ✨ Signal for custom element data - tracks user input reactively
    customElementData = signal<any>({});
    goingToStateWithoutSaving: string;
    zoomMemoForm: TipZoomMemoFormComponent;
    zoomElement: TipQaUiElement;
    recordLockIsProcessing: boolean;
    // ✨ Use counter pattern for refreshDataSource - increment to trigger effects
    refreshDataSource = signal<boolean>(false);
    constructor(public name: string, public angularDataService: AngularDataService, public navigationService: NavigationService, public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public advProductQualityService: AdvProductQualityService, router: Router) {
        super(name, angularDataService, navigationService, domain, tipSharedService, router);

        // Initialize lang signal with language data
        const langObj = this.angularDataService?.languageObject();
        if (langObj && langObj[0]) {
            this.lang.set(langObj[0]);
        }

        this.domain.userHasEditAccess.set(lodash.get(this, 'userData.menuAccessMap.APQfrmApqProcess1075.accessType') == 'E');
    }

    onInit(): void {
        super.onInit();
        this.activate();
        this.recordLockIsProcessing = false;
        this.subscribeForRecordLockNotification();
    }

    makeScreenViewOnly() {
        this.resetEditFlags();
        this.domain.setIsApqRecordViewOnly(true);
        this.domain.dispatchEvent("MAKE_SCREEN_VIEW_ONLY");
    }

    setScreenViewOnly(value: boolean) {
        // this is a placeholder, this child class should implement this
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
        this.domain.selectedApqListRow.set(record);
        this.setOriginalCurrentApqRecord();
        // Uses findIndex with property comparison instead of indexOf because the record parameter may be a cloned object
        this.domain.currentApqRecordIndex.set(this.domain.currentGridResults().findIndex(r => r.apqsn === record.apqsn));
        this.domain.setApqData({});
        if (changeSelectedRow) {
            changeSelectedRow(false);
        }
        if (record.apqsn) {
            return this.getApqData(record)
                .then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (data.apqRecord) {
                        this.setApqDataInScreen(data);
                    }
                });
        }
    }

    navigateToIdentification(stateParams = {}, alternateBroadcastMessage: APQDomainEvents = null) {
        if (objectIsEmpty(stateParams) && this.navigationService.getCurrentState().name.includes('/app/advproductquality/apqidentification')) {
            if (alternateBroadcastMessage) {
                this.domain.dispatchEvent(alternateBroadcastMessage);
            }
        } else {
            this.navigate(['/app/advproductquality/apqidentification'], stateParams);
        }
    }

    navigateToProcessing() {
        this.navigate(['/app/advproductquality/apqprocessing']);
    }

    navigateToApproval() {
        this.navigate(['/app/advproductquality/apqapprovals']);
    }

    navigateToClosure() {
        this.navigate(['/app/advproductquality/apqclosure']);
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
        return firstValueFrom(this.advProductQualityService.getApqData(params));
    }

    setOriginalCurrentApqRecord() {
        let currentSelectedRow = lodash.cloneDeep(this.domain.selectedApqListRow());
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

    tipUiDataModified() {
        // separate method because dataModified expect a boolean as first param and current tipui will always send an event in that place
        this.dataModified();
    }

    dataModified(lockRecord = true) {
        this.domain.setIsApqUpdating(true);
        if (lockRecord && !this.domain.isApqCreating()) {
            this.lockApqRecord(this.domain.getApqRecord().apqsn);
        }
    }

    showWarningMessage(msgKey: string) {
        return this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showMessageBox(message: string, option, preserveSpaces?: boolean) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), option, undefined, undefined, preserveSpaces);
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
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

    /**Called when user click on Add Data segment from APQ Type setup*/
    addDataSegment(findFormComponent: DataSegmentFindFormComponent) {
        let findFormParams = {
            "appliesTo": "APQ"
        };
        findFormComponent.showFindForm(findFormParams);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow: DataSegmentFindFormEvent) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.showWarningMessage("DUPLICATE_DATA_SEGMENT_IN_TAB");
                } else {
                    let newElementToAdd = lodash.cloneDeep(selectedElements[i]) as any;
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.update(list => [...list, newElementToAdd]);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.updateApqType(this);
                }
            }
        }
    }
    /**Call this function for each custom element */
    prepareElementToDisplay(customElement: CustomElementDTO, isReadOnly) {
        const elementToView: TipQaUiElement = customElement as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = customElement.isRequired === "T" ? true : false;
        elementToView.mruCapable = customElement.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        if (this.isSegmentLabelEditAllowed()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.isCustomElementUpdated = true;
                this.updateApqType(this);
            };
        }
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
        // ✨ Set dataSource to current custom element data (gets signal value)
        elementToView.dataSource = this.customElementData();
        elementToView.ngChangeEvent = this.tipUiDataModified.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoForm.bind(this);
        elementToView.bindValue = customElement.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';

        // ✨ Update signal immutably
        if (elementToView.defaultSelectedOption) {
            this.customElementData()[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData()[elementToView.bindValue] = null;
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
        this.tipUiDataModified();
        // ✨ Trigger UI refresh for attachment bar (attachment saved/modified)
        this.refreshDataSource.update(val => !val);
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
            for (let key of this.lookUpUIElementById.keys()) {
                const element = this.lookUpUIElementById.get(key)
                if (element.isCustomElement) {
                    if (element.isRequired != element.forceRequired) {
                        element.isRequired = element.forceRequired;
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
        // ✨ Reset custom element data signal
        this.customElementData.set({});
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.advProductQualityService.getAllCustomElements(params)).then(data => {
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
                            this.adminDrawerView.update(list => [...list, data.elements[i]]);
                        }
                    }
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData(apqRecord: ExtendedApqRecord) {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (this.lookUpUIElementById.get(key).isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById.get(key).elementId);
                }
            }
        }

        this.clearCustomDataElementValues(elementIdList);

        if (apqRecord && apqRecord.apqsn && elementIdList.length > 0) {
            let params: ApqCustomDataGetRequestDTO = {
                "elementIdList": elementIdList,
                "apqsn": apqRecord.apqsn,
                "screenName": this.name,
                "businessUnit": apqRecord.businessUnit
            };
            return firstValueFrom(this.advProductQualityService.getSavedCustomElementDataForApq(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                        // ✨ Increment counter to trigger UI refresh in child components
                        this.refreshDataSource.update((val) => !val);
                    }
                }
            });
        }
    }

    /** Clears the values for custom data elements */
    clearCustomDataElementValues(elementIdList) {
        // ✨ Collect all updates first, then apply immutably
        const updates = {};

        for (let i = 0; i < elementIdList.length; i++) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (elementIdList[i] == this.lookUpUIElementById.get(key).elementId) {
                    switch (this.lookUpUIElementById.get(key).elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            updates[elementIdList[i]] = '';
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            updates[elementIdList[i]] = "";
                            if (this.lookUpUIElementById.get(key).attachmentSettings) {
                                this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = null;
                            }
                            break;
                        case 'number':
                            updates[elementIdList[i]] = "";
                            break;
                        case 'date':
                            updates[elementIdList[i]] = "";
                            break;
                        case 'timeControlled':
                            updates[elementIdList[i]] = "";
                            updates[elementIdList[i].elementId + 'ev2'] = "";
                            updates[elementIdList[i].elementId + 'ev3'] = "";
                            break;
                        default:
                            break;
                    }
                }
            }
        }

        // ✨ Apply all updates mutably to preserve object reference
        if (Object.keys(updates).length > 0) {
            const data = this.customElementData();
            Object.assign(data, updates);
            // ✨ Trigger signal to notify effects of changes (same reference, but content changed)
            this.customElementData.set(data);
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb: ApqCustomData[], isFlowing?: boolean, isfromOtherModule?: boolean) {
        if (dataFromDb && dataFromDb.length > 0) {
            // ✨ Collect synchronous updates
            const updates = {};

            for (let i = 0; i < dataFromDb.length; i++) {
                for (let element of this.lookUpUIElementById.values()) {
                    if (dataFromDb[i].elementId == element.elementId) {
                        switch (element.elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                                updates[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'radiogroup':
                                updates[dataFromDb[i].elementId] = dataFromDb[i].textValue ? dataFromDb[i].textValue : this.lookUpUIElementById.get(dataFromDb[i].elementId).defaultSelectedOption;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    // ✨ Async update - mutate directly to preserve object reference
                                    if(!isFlowing) {
                                        this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                            const customData = this.customElementData();
                                            customData[dataFromDb[i].elementId] = data.text;
                                            element.memoTextOriginal = "";
                                            // ✨ Trigger signal to notify effects
                                            this.customElementData.set(customData);
                                            // ✨ Trigger UI refresh for dx-html-editor (async data load)
                                            this.refreshDataSource.update((val) => !val);
                                        });
                                    } else {
                                        this.getItemMasterMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                            const customData = this.customElementData();
                                            customData[dataFromDb[i].elementId] = data.text;
                                            element.memoTextOriginal = "";
                                            // ✨ Trigger signal to notify effects
                                            this.customElementData.set(customData);
                                            // ✨ Trigger UI refresh for dx-html-editor (async data load)
                                            this.refreshDataSource.update((val) => !val);
                                        });
                                    }
                                } else {
                                    updates[dataFromDb[i].elementId] = dataFromDb[i].textValue || "";
                                    if (element.memoTextOriginal !== undefined) {
                                        element.memoTextOriginal = "";
                                    }
                                }
                                if (dataFromDb[i].attachmentGrp && element.attachmentSettings) {
                                    if (isfromOtherModule) {
                                        this.copyAttachmentFromSourceModuleToDestModule("G" as AttachmentModuleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                            "APQ", this.userData.businessUnit).then(data => {
                                            element.attachmentSettings.attachmentGrp = data;
                                            // ✨ Trigger UI refresh for attachment bar (async copy on navigation)
                                            this.refreshDataSource.update(val => !val);
                                        });
                                    } else {
                                        element.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                        // ✨ Trigger UI refresh for attachment bar (loaded on navigation)
                                        this.refreshDataSource.update(val => !val);
                                    }
                                } else if(element.attachmentSettings) {
                                    element.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                    // ✨ Trigger UI refresh for attachment bar (loaded on navigation)
                                    this.refreshDataSource.update(val => !val);
                                }
                                break;
                            case 'number':
                                updates[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimepicker':
                            case 'datetimewithstamp':
                                let dateValue = dataFromDb[i].dateValue;
                                if (dateValue) {
                                    updates[dataFromDb[i].elementId] = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
                                } else {
                                    updates[dataFromDb[i].elementId] = null;
                                }
                                break;
                            case 'timeControlled':
                                updates[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                if (dataFromDb[i].startTime) {
                                    updates[dataFromDb[i].elementId + 'ev2'] = typeof dataFromDb[i].startTime === 'string' ? new Date(dataFromDb[i].startTime) : dataFromDb[i].startTime;
                                }
                                if (dataFromDb[i].endTime) {
                                    updates[dataFromDb[i].elementId + 'ev3'] = typeof dataFromDb[i].endTime === 'string' ? new Date(dataFromDb[i].endTime) : dataFromDb[i].endTime;
                                }
                                break;
                            default:
                                updates[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                        }
                    } else if(typeof element.elementId == "number" && this.customElementData()[element.elementId] && !dataFromDb.find(item => item.elementId === element.elementId)) {
                        updates[element.elementId] = null;
                        if(element.attachmentSettings) {
                            element.attachmentSettings.attachmentGrp = 0;
                        }
                        if(element.elementType == "radiogroup") {
                            updates[element.elementId] = this.lookUpUIElementById.get(element.elementId).defaultSelectedOption;
                        }
                    }
                }
            }

            // ✨ Apply all synchronous updates mutably to preserve object reference
            if (Object.keys(updates).length > 0) {
                const data = this.customElementData();
                Object.assign(data, updates);
                // ✨ Trigger signal to notify effects of changes
                this.customElementData.set(data);
            }
            this.refreshDataSource.update(val => !val);
        }
    }

    getMemoTextByMtsn(mtsn: number) {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType": 'APQ',
            "rStatus": 'A',
            "mtsn": mtsn
        };
        return firstValueFrom(this.advProductQualityService.getMemoText(params)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    getItemMasterMemoTextByMtsn(mtsn: number) {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType": 'G',
            "rStatus": 'A',
            "mtsn": mtsn
        };
        return firstValueFrom(this.advProductQualityService.getMemoText(params)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    /**Save custom element data in DB*/
    saveCustomElementsData(apqRecord: ExtendedApqRecord): Promise<void> {
        let dataToSave = this.createCustomElementDataDto();
        if (apqRecord && apqRecord.apqsn) {
            let params: ApqCustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "apqsn": apqRecord.apqsn,
                "screenName": this.name
            };
            return firstValueFrom(this.advProductQualityService.saveCustomElementDataForApq(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                    return Promise.reject();
                }
                return Promise.resolve();
            });
        }
        return Promise.resolve();
    }

    validateRequiredCustomFields(viewList = []) {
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

    prepareErrorMessageForCustomElements(invalidCustomElements: TipQaUiElement[]) {
        let errorMessage = '';
        invalidCustomElements.forEach(key => {
            let str = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD");
            errorMessage += str.replace("%1%", this.getVariMessage(key)) + '\n';
        });
        return errorMessage;
    }

    showErrorMessageForInvalidFields(errorMessage) {
        this.showWarningMessage(errorMessage)
            .then(() => this.doFocus());
    }

    getInvalidCustomElements(viewName, invalidCustomElements: TipQaUiElement[]) {
        const list = typeof this[viewName] === 'function'? this[viewName](): this[viewName];
        list.forEach(element => {
            if (!this.isElementValid(element)) {
                invalidCustomElements.push(element.label);
            }
        });
    }

    isElementValid(element: TipQaUiElement) {
        let isValid = true;
        // ✨ Read from signal
        if (element.isCustomElement && element.isRequired && isNullOrEmpty(this.customElementData()[element.bindValue])) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.focusId = "" + element.id;
            isValid = false;
        }
        return isValid;
    }

    handleValidationErrors(message: string, ignoreUiElements?) {
        let notFoundFields: string[] = [];
        let invalidFields: string[] = [];
        let errors: ApqValidationError = JSON.parse(message);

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

    getPreventOrWarningMessages(invalidFields: string[], notFoundFields: string[]) {
        let errorAndWarningMessageObj: {errorMessage?: string, warningMessage?: string} = {};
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
            if (key == 'apqPo') {
                errorMessage += this.getVariMessage("PLEASE_ENTER_VALID_PO_NUMBER_AND_LINE_AND_RELEASE_COMBINATION") + '\n';
            } else {
                errorMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
            }
        });
        return errorMessage;
    }

    prepareWarningMessage(notFoundFields: string[]) {
        let warningMessage = '';
        let notFoundFieldLabels: string[] = [];
        this.focusId = notFoundFields[0];
        let apqPoIndex = notFoundFields.indexOf('apqPo');
        if (apqPoIndex > -1) {
            notFoundFields.splice(apqPoIndex, 1);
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

    getDisplayLabel(key: string) {
        let displayLabelOfAllValidationRequiredField = this.getAllValidationRequiredFieldWithDisplayLabel();
        return displayLabelOfAllValidationRequiredField[key];
    }

    getAllValidationRequiredFieldWithDisplayLabel() {
        return {
            'apqSummary': 'APQ_SUMMARY',
            'apqPo': 'PO_NUMBER',
            'apqSupplier': 'SUPPLIER',
            'siteCode': 'SITE_CODE',
            'apqPn': 'PART_NUMBER',
            'apqProgramcode': 'PROGRAM_CODE',
            'apqProject': 'PROJECT',
            'apqContract': 'CONTRACT',
            'customerNumber': 'CUSTOMER',
            'owner': 'OWNER',
            'dueDate': 'DATE_DUE',
            'category': 'CATEGORY_CODE',
            'riskAssessmentLevel': 'RISK_ASSESSMENT_LEVEL',
            'apqDocumentCompleted': 'APQP_DOCUMENT_COMPLETE',
            'customerName': 'CUSTOMER_NAME'
        };
    }

    isUserAcceptedWarning(errorMessage: string, warningMessage: string) {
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

    /**Create custom element data dto for save request*/
    createCustomElementDataDto() {
        let customElementDataDTO: CustomElementDataDTO[] = [];
        // ✨ Get current signal value
        const customData = this.customElementData();

        if (customData) {
            // ✨ Collect ev2/ev3 updates first
            const updates = {};
            for (let key in customData) {
                if (key.includes('ev2') && !customData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    updates[newKey] = "";
                }
                if (key.includes('ev3') && !customData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    updates[newKey] = "";
                }
            }
            // ✨ Apply updates mutably to preserve object reference
            if (Object.keys(updates).length > 0) {
                Object.assign(customData, updates);
                // ✨ Trigger signal to notify effects (though usually not needed during save)
                this.customElementData.set(customData);
            }

            // Use the same customData reference (already contains updates)
            const updatedCustomData = customData;

            for (let key in updatedCustomData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data: any = {};
                    // Some elements are being stored as String representation of Numbers for custom elements. Unary check placed to cast to Number when encountered
                    // so save can be performed
                    const element = isNaN(+key) ? this.lookUpUIElementById.get(key) : this.lookUpUIElementById.get(Number(key));
                    data.elementId = key;
                    data.guiElementsFk = element.guiElementsPk;
                    switch (element.elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = updatedCustomData[key];
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = updatedCustomData[+key];
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (element.attachmentSettings && element.attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = element.attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(updatedCustomData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = updatedCustomData[key] ? dateToFrmtDateDetailedWithoutAmPm(updatedCustomData[key], true) : null;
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

    lockApqRecord(apqsn): Promise<RecordLockStatusDTO> {
        if (this.domain.lockedSnInCurrentSession() != this.domain.getApqRecord().apqsn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            return this.lockApq(apqsn).then((result)=>{
                this.recordLockIsProcessing = false;
                return result;
            });
        } else {
            return Promise.resolve(null);
        }
    }

    lockApq(lockSn: number) {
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

            return firstValueFrom(this.tipSharedService.angularDataService.lockRecord(params))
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
            this.tipSharedService.angularDataService.unLockRecord(params, cleanup).subscribe(() => {});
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
        return this.domain.lockedSnInCurrentSession();
    }

    isCurrentRecordLockedByOther() {
        return this.domain.currentRecordLockedByOther();
    }

    isCurrentRecordLockedByCurrentSession() {
        return this.getRecordLockedInCurrentSession() > 0;
    }

    getRecordLockStatusMessage() {
        return this.domain.recordLockStatusMessage();
    }

    checkRecordLockStatus(lockSn: number, showInfoMessageIfLockedByOther: boolean) {
        let previouslock = lodash.cloneDeep(this.domain.currentRecordLockedByOther());
        this.resetRecordLockInformation();
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "lockSN": lockSn,
            "moduleCode": "APQ"
        };
        return firstValueFrom(this.tipSharedService.angularDataService.recordLockStatus(params))
            .then(result => result.body)
            .then(data => {
                this.handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther, previouslock);
                return data;
            });
    }

    handleRecordLockStatusResponse(data: RecordLockStatusDTO, lockSn: number, showInfoMessageIfLockedByOther: boolean, previouslock?: any) {
        if (data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            if (showInfoMessageIfLockedByOther) {
                this.showWarningMessage(this.getRecordLockStatusMessage());
            }
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            return this.handleRecordLockedByLoggedInUser(lockSn, data.lockedInOtherSession, data);
        } else {
            this.resetRecordLockInformation();
            if(previouslock) {
                this.refreshSelectedRecord();
            }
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
        return firstValueFrom(this.tipSharedService.angularDataService.updateRecordLockWithNewSession(params))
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

    setRecordLockedByOther(recordLockStatus: RecordLockStatusDTO) {
        this.domain.lockedSnInCurrentSession.set(0);
        this.domain.currentRecordLockedByOther.set(true);
        if (!objectIsEmpty(recordLockStatus)) {
            this.domain.recordLockStatusMessage.set(generateRecordLockInfoMessage(this.lang(), recordLockStatus));
        }
        this.makeScreenViewOnly();
    }

    resetRecordLockInformation() {
        this.domain.lockedSnInCurrentSession.set(0);
        this.domain.currentRecordLockedByOther.set(false);
        this.domain.recordLockStatusMessage.set("");
    }

    setRecordLockedInCurrentSession(sn: number, recordLockStatus: RecordLockStatusDTO) {
        this.domain.lockedSnInCurrentSession.set(sn);
        this.domain.currentRecordLockedByOther.set(false);
        this.domain.recordLockStatusMessage.set(generateRecordLockInfoMessage(this.lang(), recordLockStatus));
    }

    isScreenReadOnly() {
        return !this.doesUserHasEditMenuAccessOnScreen() || objectIsEmpty(this.domain.apqData()) || this.domain.isApqRecordViewOnly();
    }

    doesUserHasEditMenuAccessOnScreen() {
        return true && this.domain.userHasEditAccess();
    }

    getSubscriptionTokenForCurrentApqRecord(apqsn?) {
        if (!apqsn) {
            apqsn = this.getCurrentRecordSn();
        }
        return "APQ" + apqsn + this.userData.businessUnit;
    }

    getCurrentRecordSn(): number {
        return this.domain.selectedApqListRow()?.apqsn || 0;
    }

    unsubscribeApqRecord() {
        if (this.notificationService) {
            this.domain.subscribedRecords().forEach(record => {
                this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentApqRecord(record.topicSn), record.scope);
            });
            this.domain.subscribedRecords.set([]);
        }
    }

    subscribeApqRecord() {
        if (this.notificationService) {
            this.unsubscribeApqRecord(); // to make sure only one subscription at a time
            this.notificationService.subscribe(this.getSubscriptionTokenForCurrentApqRecord(), this);
            this.domain.subscribedRecords.update(arr => [...arr, {
                topicSn: this.getCurrentRecordSn(),
                scope: this
            }]);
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
        this.dmWhereUsedDataChanged = false;
    }

    isEditingRecord() {
        return (this.domain.isApqCreating() || this.domain.isApqUpdating());
    }

    isGoingToIdentificationToCreate(goingToState) {
        return goingToState.includes("/app/advproductquality/apqidentification") && this.domain.isApqCreating();
    }

    isViewOnlyUIConfig() {
        return lodash.get(this, 'userData.menuAccessMap.APQfrmApqType1080.accessType', null) != 'E';
    }

    getListQueryConditions() {
        return lodash.get(this, "domain.query.conditions", null);
    }

    saveDataCompleted(apqData: ApqData, apqListRow: ApqListResultDTO, insertNewRecord: boolean, unlock = true) {
        if (unlock) {
            this.unlockApq(this.domain.getApqRecord().apqsn, true);
        }
        this.resetEditFlags();
        if (!objectIsEmpty(apqData)) {
            this.setApqDataInScreen(apqData);
        }
        if (!objectIsEmpty(apqListRow)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(apqListRow);
            }
            this.updateSelectedListRow(apqListRow);
        }
    }

    updateSelectedListRow(apqListRow: ApqListResultDTO) {
        let selectedListRow = this.domain.getSelectedListRow();
        if (objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, apqListRow);
        let matchFunction = (apqRec1: ApqListResultDTO, apqRec2: ApqListResultDTO) => apqRec1.apqsn == apqRec2.apqsn && apqRec1.businessUnit == apqRec2.businessUnit;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), apqListRow, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), apqListRow, matchFunction);
        this.domain.setSelectedListRow(selectedListRow);
        this.domain.setOriginalCurrentSelectedRow(selectedListRow);
    }

    findAndMergeRecordOnList(list: ApqListResultDTO[], record: ApqListResultDTO, match = (a: ApqListResultDTO, b: ApqListResultDTO) => false) {
        let item = list.find(element => match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    insertRecordIntoGrid(listRow: ApqListResultDTO) {
        let originalGridList = this.getOriginalGridRecords();
        let gridListResult = this.getCurrentGridRecords();

        gridListResult.push(listRow);
        originalGridList.push(listRow);
        this.domain.currentApqRecordIndex.set(gridListResult.length - 1);
        this.domain.setSelectedListRow(listRow);
    }

    getCurrentGridRecords() {
        if (!this.domain.currentGridResults()) {
            this.domain.currentGridResults.set([]);
        }
        return this.domain.currentGridResults();
    }

    getOriginalGridRecords() {
        if (!this.domain.originalApqGridData()) {
            this.domain.originalApqGridData.set([]);
        }
        return this.domain.originalApqGridData();
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    isClsAssignedToUser(apqRecord: ExtendedApqRecord, apqType: ApqTypeHist) {
        return (apqType && apqType.restrictCls && apqType.restrictCls == "T" &&
            apqRecord && apqRecord.apqWhoResp &&
            !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, apqRecord.apqWhoResp, this.enums.MODULE_NAME.APQ));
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
                        this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        return false;
                    }
                    let self = this;
                    if (this.isFromUIConfig && "apqTypeDomain" in self) {
                        const apqTypeDomain: ApqTypeDomain = self["apqTypeDomain"] as ApqTypeDomain;
                        if (apqTypeDomain.recordEdited) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => {});
                            return false;
                        }
                    }
                }
                super.cleanup(eventType, transitionInfo);
                if ((this.name == 'apqTaskPlan' || !goingToState.includes("/app/advproductquality") || goingToState.includes("/app/advproductquality/apqlist"))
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

    //update selected row after unlock from another user.
    refreshSelectedRecord(): void {

        let self = this;
        this.domain.isRecordRefreshing.set(true);

        let params: AdvProductQualityRequestDTO = {
            "apqsn":        this.domain.apqData().apqRecord.apqsn,
            "businessUnit": self.userData.businessUnit,
        };
        this.advProductQualityService.getApqData(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data) {
                        this.domain.setApqData(data);
                        this.domain.setApqRecord({ ...this.domain.getApqRecord(), ...this.domain.getApqRecordAdditionalInfo() });
                        this.formatStringToDate(this.domain.getApqRecord());
                        this.resetApqRecordTextAttachmentEditFlags(this.domain.getApqRecord());
                        this.domain.setHeaderInfo(this.domain.getApqRecord());
                        if (data.isApqViewOnly) {
                            this.makeScreenViewOnly();
                        }
                    }
                }
                this.domain.dispatchEvent("RECORD_REFRESHED");
            });
    }

    override hasUnsavedChanges(): boolean {
        $log.info("APQ hasUnsavedChanges called - isApqCreating:", this.domain.isApqCreating(), "isApqUpdating:", this.domain.isApqUpdating());
        // Check if user is currently creating or updating a record
        if (this.domain.isApqCreating() || this.domain.isApqUpdating()) {
            $log.info("APQ has unsaved changes - creating/updating flag is true");
            return true;
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking APQ records on confirmed exit");
        // Unlock the current record if it exists and is locked in current session
        if (this.getRecordLockedInCurrentSession() && this.getRecordLockedInCurrentSession() !== 0) {
            this.unlockApq(this.getRecordLockedInCurrentSession(), true);
        }
    }
}

import { UIRouter } from "@uirouter/core";
import lodash from "lodash";
import DataService from "../../common/dataservice/dataService";
import $log from 'hlog'
import { BaseRequestDTO } from "../../common/dataservice/dto/baseRequestDTO.model";
import { CustomElementDTO } from "../../common/dataservice/dto/customElementDTO.model";
import { CustomElementGetRequestDTO } from "../../common/dataservice/dto/customElementGetRequestDTO.model";
import { ElementSpecificDataDTO } from "../../common/dataservice/dto/elementSpecificDataDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { RecordLockingRequestDTO } from "../../common/dataservice/dto/recordLockingRequestDTO.model";
import { RecordLockStatusDTO } from "../../common/dataservice/dto/recordLockStatusDTO.model";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { showModal } from "../../utils/htmlComponentUtils";
import { firstValueFrom } from "../../utils/observableUtils";
import { generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../baseComponent.controller";
import { TipZoomMemoFormComponent } from "../common/tipZoomMemoForm/tipZoomMemoForm.component";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import { TipQaUiElement, TipQaUiEvent } from "../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { ChangeManagementService } from "./changeManagement.svc";
import { copyProperties, isNullOrEmpty } from "../../utils/objectUtils";
import { ChangeManagementResponseDTO } from "../../common/dataservice/dto/changeManagementResponseDTO.model";
import { ChangeManagementRequestDTO } from "../../common/dataservice/dto/changeManagementRequestDTO.model";
import { GenericCustomDataGetRequestDTO } from "../../common/dataservice/dto/genericCustomDataGetRequestDTO.model";
import { CustomDataSaveRequestDTO } from "../../common/dataservice/dto/customDataSaveRequestDTO.model";
import { ReassignCmRequestDTO } from "../../common/dataservice/dto/reassignCmRequestDTO.model";
import dxDataGrid from "devextreme/ui/data_grid";
import { ViewChild } from "@angular/core";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from "../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { listNullOrEmpty } from "../../utils/listUtils";
import { CmRecord } from "../../common/dataservice/domain/cmRecord.model";
import { ChangeManagementDomain, CmDomainEvents } from "./changeManagement.domain";

type ProcessReportOption = {
    reportType?: any;
    reportOption?: string;
    printRelatedAttachments?: boolean;
    headerImage?: boolean;
    includeTaskPlanning?: boolean;
    businessUnit?: string;
}
export class ChangemanagementCommonController extends BaseComponentController {
    dataService: DataService;
    uiRouter: UIRouter;
    messageDialogBoxService: MessageDialogBoxService;
    isFromUIConfig: boolean;
    focusId: string;
    customElementData: any;
    zoomElement: TipQaUiElement;
    zoomMemoForm: TipZoomMemoFormComponent;
    adminDrawerView: TipQaUiElement[];
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    goingToStateWithoutSaving: string;
    processReport: ProcessReportOption;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();

    constructor(public name: string, public domain: ChangeManagementDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public changeManagementService: ChangeManagementService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.dataService = tipSharedService.dataService;
        this.uiRouter = tipSharedService.uiRouter;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.tipSharedService = tipSharedService;
        this.domain.userHasEditAccess = lodash.get(this, 'userData.menuAccessMap.CMfrmCmProcess1130.accessType') == 'E';
    }

    onInit(): void {
        super.onInit();
    }
    
    isComingFromDifferentScreen(): boolean {
        return !this.rootScope.previousState.includes('app.changemanagement');
    }

    isHeaderScreen(): boolean {
        return this.name == this.domain.CHANAGE_MANAGEMENT_ENUMS.screenNames.Header;
    }

    doesUserHasEditMenuAccessOnScreen(): boolean {
        return this.domain.userHasEditAccess;
    }

    getEmptyCmData(): ChangeManagementResponseDTO {
        return {
            "cmRecord":       {},
            "cmType":         {},
            "additionalInfo": {
                "partDescription": null
            },
            "isCmViewOnly": true
        };
    }

    navigateToIdentification (stateParams = {}, alternateBroadcastMessage : CmDomainEvents = null) {
        if (this.objectIsEmpty(stateParams) && this.rootScope.currentState.includes('app.changemanagement.cmidentification')) {
            if (alternateBroadcastMessage) {
                this.domain.dispatchEvent( alternateBroadcastMessage );
            }
        } else {
            this.uiRouter.stateService.go( 'app.changemanagement.cmidentification', stateParams );
        }
    }

    navigateToProcessing() {
        this.uiRouter.stateService.go('app.changemanagement.cmprocessing');
    }

    navigateToApproval() {
        this.uiRouter.stateService.go('app.changemanagement.cmapprovals');
    }

    navigateToClosure() {
        this.uiRouter.stateService.go('app.changemanagement.cmclosure');
    }

    showCmTypeModal() {
        showModal('#cmTypeSelectId');
    }

    setDomainFlagsForCmCreation() {
        this.domain.setIsCmCreating(true);
        this.domain.setIsCmUpdating(false);
    }

    setOriginalCurrentCmRecord() {
        let currentSelectedRow = lodash.cloneDeep(this.domain.selectedCmListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
    }

    saveChanges() {
        //saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.dispatchEvent( "SAVE_CM" );
        //}); To-Do Uncomment
    }

    cancelChanges() {
        //cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.setIsCmCreating(false);
            this.domain.setIsCmUpdating(false);
            if (!this.objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
            } else {
                this.setCmDataInScreen(this.getEmptyCmData());
                this.uiRouter.stateService.go('app.changemanagement.cmlist');
            }
        //}); To-do uncomment
    }

    navigateCmRecord(indexMove) {
        if (this.domain.currentGridResults) {
            if (indexMove == 0) {
                this.selectCmGridRow(0);
            } else if (indexMove >= this.domain.currentGridResults.length - 1) {
                this.selectCmGridRow(this.domain.currentGridResults.length - 1);
            } else {
                this.selectCmGridRow(this.domain.currentCmRecordIndex + indexMove);
            }
        }
    }

    selectCmGridRow ( index ) {
        if ( index > -1 ) {
            if ( this.domain.getCmRecord() && this.domain.getCmRecord().cmsn > 0 ) {
                this.unlockCm( this.domain.getCmRecord().cmsn, false );
            }

            this.domain.currentCmRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentCmRecordIndex] );
        }
    }

    cleanUpForPreviousRecord() {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockCm(this.getRecordLockedInCurrentSession(), true);
        }
        this.unsubscribeCmRecord();
    }

    setCurrentRecord(record) {
        this.cleanUpForPreviousRecord();
        this.domain.selectedCmListRow = record;
        this.setOriginalCurrentCmRecord();
        this.domain.currentCmRecordIndex = this.domain.currentGridResults.findIndex(row => row.cmsn == record.cmsn && row.businessUnit == record.businessUnit);
        this.domain.setCmData({});

        return firstValueFrom(this.getCmData(record)).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.cmRecord) {
                this.setCmDataInScreen(data);
                this.domain.dispatchEvent("CM_RECORD_CHANGED");
            }
        });
    }

    getCmData(record) {
        let params : ChangeManagementRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "cmsn":         record.cmsn,
        };
        return this.changeManagementService.getCmData(params);
    }

    showWarningMessage(msgKey) {
        return this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showMessageBox(message, option) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    getCmAuxiliaryData (force) {
        if (force || this.objectIsEmpty(this.domain.cmPwadmin)) {
            let params : BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.changeManagementService.getCmAuxiliaryData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.cmPwadmin) {
                            this.domain.cmPwadmin = data.cmPwadmin;
                        }
                        this.domain.categoryList = data.categoryList ? data.categoryList : [];
                        this.domain.changeDispositionList = data.changeDispositionList ? data.changeDispositionList : [];
                        this.domain.changeClassificationList = data.changeClassificationList ? data.changeClassificationList : [];
                        this.domain.changePriorityList = data.changePriorityList ? data.changePriorityList : [];
                    }
                });
        }
    }

    subscriptionEnabled () {
        return this.domain.getCmRecord() && this.domain.getCmRecord().cmsn && this.domain.cmPwadmin && (this.domain.cmPwadmin.allowSubscribeOwnLogin === 'T' || this.domain.cmPwadmin.allowSubscribeAllLogin === 'T');
    }

    openSubscriptionPromp() {
        /*this.findFormLoaded.subscriptionPrompt = true;
        let params = {
            "cmsn":                   this.domain.getCmRecord().cmsn,
            "allowSubscribeOwnLogin": this.domain.cmPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": this.domain.cmPwadmin.allowSubscribeAllLogin,
            "supplier":               this.domain.getCmRecord().cmSupplier,
            "siteCode":               this.domain.getCmRecord().siteCode,
            "supplierRestricted":     this.domain.supplierRestrictionObj.supplierRestricted
        };
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openCmSubscriptionPrompt(params);
        }, 0); */
        // To-do Implement Later.
    }

    getCmRecordToRead() {
        return lodash.cloneDeep(this.domain.getCmRecord());
    }

    doFocus() {
        if (this.focusId) {
            $('#' + this.focusId).trigger('focus');
            this.focusId = "";
        }
    }

    // If new date fields are added, please update in CaIdentification controller as well
    getAllDateFieldsOfCmRecord() {
        return [ 'cmDateCreat', 'dateModified', 'dueDate', 'cmExtension',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

    /** formate Date field to save the record */
    formatDatesToString (cmRecord) {
        if (cmRecord) {
            let allDateFields = this.getAllDateFieldsOfCmRecord();
            allDateFields.forEach(dateField => {
                cmRecord[dateField] = cmRecord[dateField] ? dateToFrmtDateDetailedWithoutAmPm(cmRecord[dateField]) : null;
            });
        }
    }

    /** formate Date fields for UI */
    formatStringToDate (cmRecord) {
        if (cmRecord) {
            let allDateFields = this.getAllDateFieldsOfCmRecord();
            allDateFields.forEach(dateField => {
                cmRecord[dateField] = cmRecord[dateField] ? frmtDateToDate(cmRecord[dateField]) : null;
            });
        }
    }

    resetCmRecordTextAttachmentEditFlags(cmRecord) {
        let textAttachmentEditFlags = [ "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isChangeDescTextRevised", "isReasonChangeTextRevised",
            "isApprovalAttachmentRevised", "isClosureAttachmentRevised", "isProcessingAttachRevised", "isChangeDescAttachRevised", "isReasonChangeAttachRevised" ];
        textAttachmentEditFlags.forEach(flagName => cmRecord[flagName] = 'F');
    }

    dataModified(lockRecord = true) {
        this.domain.setIsCmUpdating(true);
        if (lockRecord && !this.domain.isCmCreating) {
            this.lockCm(this.domain.getCmRecord().cmsn);
        }
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    /**Called when user click on Add Data segment from CM Type setup*/
    addDataSegment(findFormComponent: DataSegmentFindFormComponent, fromEng?: boolean) {
        let findFormParams = {
            "appliesTo": "CM",
            "fromEngr": fromEng
        };
        findFormComponent.showFindForm(findFormParams);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRows: DataSegmentFindFormEvent) {
        let selectedElements = !listNullOrEmpty(selectedRows) ? selectedRows : null;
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
                    this.updateCmType(this);
                }
            }
        }
    }

    updateCmType(self: any) {
        // this is a placeholder method, the child class should implement this method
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
        if (this.isFromUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                //this.updateCmType(this); // TO-Do add method in Child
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
            elementToView.attachmentSaveEvent = this.tipUiDataModified.bind(this);
        }
    }

    tipUiDataModified() {
        // separate method because dataModified expect a boolean as first param and current tipui will always send an event in that place
        this.dataModified();
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    getAttachmentSettings(isReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          isReadOnly,
            "moduleType":          "CM",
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
        let moduleFk = this.domain.getCmType() ? this.domain.getCmType().cmTypePk : 0;
        let moduleRev = this.domain.getCmType() ? this.domain.getCmType().typeRev : 0;
        let moduleSn = 0;
        let params : CustomElementGetRequestDTO = {
            "moduleFk":     moduleFk,
            "moduleRev":    moduleRev,
            "moduleSn":     moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "CM",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.changeManagementService.getAllCustomElements(params)).then(data => {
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
    loadCustomElementsData(cmRecord) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( let key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if (cmRecord && cmRecord.cmsn && elementIdList.length > 0) {
            let params : GenericCustomDataGetRequestDTO = {
                "elementIdList": elementIdList,
                "moduleName":    "CM",
                "moduleSn":      cmRecord.cmsn,
                "screenName":    this.name,
                "businessUnit":  cmRecord.businessUnit
            };
            return firstValueFrom(this.changeManagementService.getSavedCustomElementData( params )).then( data => {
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
    assignCustomDataToElement ( dataFromDb ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = lodash.cloneDeep(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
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
                    }
                }
            }
        }
    }

    getMemoTextByMtsn( mtsn ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'CM',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.changeManagementService.getMemoText( params )).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }

    /**Save custom element data in DB*/
    saveCustomElementsData (cmRecord) {
        let dataToSave = this.createCustomElementDataDto();
        if (cmRecord && cmRecord.cmsn) {
            let params: CustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "moduleSn":           cmRecord.cmsn,
                "screenName":         this.name
            };
            firstValueFrom(this.changeManagementService.saveCustomElementDataForCm(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                }
                return [];
            });
        }
        return Promise.resolve([]);
    }

    /**Creat custom element data dto for save request*/
    createCustomElementDataDto (): CustomElementDTO[] {
        let customElementDataDTO: CustomElementDTO[] = [];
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
                    let data: any = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch ( this.lookUpUIElementById[key].elementType ) {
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
                            if ( this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm( this.customElementData[key], true ) : null;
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

    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        let moduleFk = this.domain.getCmType() ? this.domain.getCmType().cmTypePk : 0;
        let moduleRev = this.domain.getCmType() ? this.domain.getCmType().typeRev : 0;
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          moduleFk,
                "moduleRev":         moduleRev,
                "moduleName":        "CM",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.changeManagementService.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    insertRecordIntoGrid(listRow) {
        let originalGridList = this.getOriginalGridRecords();
        let gridListResult = this.getCurrentGridRecords();

        gridListResult.push(listRow);
        originalGridList.push(listRow);
        this.domain.currentCmRecordIndex = gridListResult.length - 1;
        this.domain.setSelectedListRow(listRow);
    }

    updateSelectedListRow(cmListRow) {
        let selectedListRow = this.domain.getSelectedListRow();
        if (this.objectIsEmpty(selectedListRow)) {
            selectedListRow = {};
        }
        lodash.merge(selectedListRow, cmListRow);
        let matchFunction = (cmRec1, cmRec2) =>  cmRec1.cmsn == cmRec2.cmsn && cmRec1.businessUnit == cmRec2.businessUnit;
        this.findAndMergeRecordOnList(this.getOriginalGridRecords(), cmListRow, matchFunction);
        this.findAndMergeRecordOnList(this.getCurrentGridRecords(), cmListRow, matchFunction);
        this.domain.setSelectedListRow(selectedListRow);
        this.domain.setOriginalCurrentSelectedRow(selectedListRow);
    }

    findAndMergeRecordOnList(list, record, match = (a, b) => false ) {
        let item = list.find(element =>  match(element, record));
        if (item) {
            lodash.merge(item, record);
        }
    }

    setCmDataInScreen(cmData) {
        if (cmData) {
            this.domain.setCmData(cmData);
            this.domain.setCmRecord({ ...this.domain.getCmRecord(), ...this.domain.getCmRecordAdditionalInfo() });
            this.formatStringToDate(this.domain.getCmRecord());
            this.resetCmRecordTextAttachmentEditFlags(this.domain.getCmRecord());
            this.domain.setHeaderInfo(this.domain.getCmRecord());
            if (cmData.isCmViewOnly) {
                this.makeScreenViewOnly();
            }
        } else {
            this.setCmDataInScreen(this.getEmptyCmData());
        }
    }

    makeScreenViewOnly() {
        this.resetEditFlags();
        this.domain.setIsCmRecordViewOnly(true);
        this.domain.dispatchEvent("MAKE_SCREEN_VIEW_ONLY");
    }

    saveDataCompleted(cmData, cmListRow, insertNewRecord, unlock = true) {
        this.resetEditFlags();
        if (!this.objectIsEmpty(cmData)) {
            this.setCmDataInScreen(cmData);
        }
        if (!this.objectIsEmpty(cmListRow)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(cmListRow);
            }
            this.updateSelectedListRow(cmListRow);
        }
        if (unlock) {
            this.unlockCm(this.domain.getCmRecord().cmsn, true);
        }
    }

    resetEditFlags() {
        this.domain.setIsCmCreating(false);
        this.domain.setIsCmUpdating(false);
    }

    getCurrentGridRecords() {
        if (!this.domain.currentGridResults) {
            this.domain.currentGridResults = [];
        }
        return this.domain.currentGridResults;
    }

    getOriginalGridRecords() {
        if (!this.domain.originalCmGridData) {
            this.domain.originalCmGridData = [];
        }
        return this.domain.originalCmGridData;
    }

    setCurrentGridRecords(recordList) {
        this.domain.currentGridResults = recordList;
    }

    getListQueryConditions() {
        return lodash.get(this, "domain.query.conditions", null);
    }

    // // #Record Lock

    shouldCheckRecordLockInThisScreen() {
        return this.name != 'changemanagement' && this.getCurrentRecordSn() > 0;
    }

    shouldSubscribeToRecordLockForCurrentRecord() {
        return this.isCurrentRecordLockedByCurrentSession() || !this.isCurrentRecordLocked();
    }

    subscribeForRecordLockNotification() {
        if (this.shouldCheckRecordLockInThisScreen()) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.getCurrentRecordSn(), true)
                .then( () => {
                    if ( this.shouldSubscribeToRecordLockForCurrentRecord() ) {
                        this.subscribeCmRecord();
                    }
                });
        }
    }

    checkRecordLockStatus(lockSn, showInfoMessageIfLockedByOther) {
        this.resetRecordLockInformation();
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "CM"
        };
        return this.dataService.recordLockStatus(params)
            .then( result => result.data)
            .then(data => {
                this.handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther);
            });
    }

    handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther) {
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

    handleRecordLockedByLoggedInUser(lockSn, lockedInOtherSession, recordLockStatus) {
        if (lockedInOtherSession === 'T') {
            return this.showMessageBox("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return this.updateRecordLockWithNewSession("CM", lockSn);
                    } else {
                        this.setRecordLockedByOther(recordLockStatus);
                    }
                });
        } else {
            this.setRecordLockedInCurrentSession(lockSn, recordLockStatus);
        }
        return Promise.resolve();
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            this.showWarningMessage(this.getRecordLockStatusMessage());
        } else {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "CM", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.setRecordLockedInCurrentSession(data.lockSn, data);
                },
                "handleLockInOtherSession": () => {
                    this.setRecordLockedByOther(data);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };
        return this.dataService.updateRecordLockWithNewSession(params)
            .then(result => result.data)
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

    lockCm ( lockSn: number ) {
        if (lockSn && this.getRecordLockedInCurrentSession() != lockSn) { // not need to lock record which is already locked in current session
            if (this.getRecordLockedInCurrentSession() > 0 ) { // if current session already locked some record and tries to lock anther one then will unlock the previous one
                const cleanUpPromise = this.unlockCm(this.getRecordLockedInCurrentSession(), true);
            }
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "CM",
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

    unlockCm ( lockSn: number, cleanup?: boolean ) {
        if (lockSn != 0 && lockSn == this.getRecordLockedInCurrentSession()) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "CM"
            };
            this.dataService.unLockRecord( params, cleanup );
            this.resetRecordLockInformation();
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

    isCurrentRecordLocked() {
        return this.isCurrentRecordLockedByCurrentSession() || this.isCurrentRecordLockedByOther();
    }

    setRecordLockedByOther(recordLockStatus: RecordLockStatusDTO): void {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = true;
        if (!this.objectIsEmpty(recordLockStatus)) {
            this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, recordLockStatus);
        }
        this.makeScreenViewOnly();
    }

    resetRecordLockInformation(): void {
        this.domain.lockedSnInCurrentSession = 0;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = "";
    }

    setRecordLockedInCurrentSession(sn: number, recordLockStatus: RecordLockStatusDTO): void {
        this.domain.lockedSnInCurrentSession = sn;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.vari, recordLockStatus);
    }

    getSubscriptionTokenForCurrentCmRecord(cmsn: number): string {
        if (!cmsn) {
            cmsn = this.getCurrentRecordSn();
        }
        return "CM" + cmsn + this.userData.businessUnit;
    }

    getCurrentRecordSn(): number {
        return lodash.get(this, "domain.selectedCmListRow.cmsn", 0);
    }

    isScreenReadOnly(): boolean {
        return !this.doesUserHasEditMenuAccessOnScreen() || this.objectIsEmpty(this.domain.cmData) || this.domain.isCmRecordViewOnly();
    }

    unsubscribeCmRecord(): void {
        if (this.notificationService) {
            this.domain.subscribedRecords.forEach(cmsn => {
                this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentCmRecord(cmsn), this);
            });
        }
    }

    subscribeCmRecord(): void {
        // if (this.notificationService) {
        //     this.unsubscribeCmRecord(); // to make sure only one subscription at a time
        //     this.notificationService.subscribe(this.getSubscriptionTokenForCurrentCmRecord(), this);
        //     this.domain.subscribedRecords.push(this.getCurrentRecordSn());
        // } To-do Implement Subsribe
    }

    isGoingToIdentificationToCreate(goingToState: string): boolean {
        return goingToState.includes( "app.changemanagement.cmidentification") && this.domain.isCmCreating;
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo ?: StateTransitionInfo ): boolean {
        $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                const goingToState = transitionInfo.goingToState;
                if (transitionInfo) {
                    let processRecordEdited = !this.isFromUIConfig && (this.isEditingRecord() || this.domain.processingGridDataEdited)
                        && !this.isGoingToIdentificationToCreate(goingToState);
                    if (processRecordEdited) {
                        this.goingToStateWithoutSaving = goingToState;
                        doLogout = false;
                        if (this.name != this.domain.CHANAGE_MANAGEMENT_ENUMS.screenNames.Header) {
                            this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        }
                        return false;
                    }
                }
                super.cleanup(eventType, transitionInfo);
                $log.info( "goingtostate=", goingToState );
                if ( ( this.name == 'cmTaskPlan' || !goingToState.includes( "app.changemanagement" ) || goingToState.includes( "app.changemanagement.cmlist" ) )
                    && this.getRecordLockedInCurrentSession() ) {
                    this.unlockCm( this.getRecordLockedInCurrentSession() );
                }
                if (this.getRecordLockedInCurrentSession() && this.notificationService) {
                    this.unsubscribeCmRecord();
                }
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.getCurrentRecordSn() ) {
                    this.unlockCm( this.getCurrentRecordSn() );
                }
                if (this.getCurrentRecordSn() && this.notificationService) {
                    this.unsubscribeCmRecord();
                }
                doLogout = false;
                break;
        }
        return true;
    }

    isEditingRecord(): boolean {
        return (this.domain.isCmCreating || this.domain.isCmUpdating);
    }


    getReassignInfoForProcess(): void {
        let cmRecord = this.domain.getCmRecord();
        let cmType = lodash.cloneDeep(this.domain.cmData.cmType);
        let reassignInfo : any = { // TO-DO Add proper Type
            "reassignCmRecord": true
        };
        switch (cmRecord.cmStatus) {
            case "NEW":
                //Target status WP
                if (!this.isNullOrEmpty(cmType.loginApprWpAssignee)) {
                    reassignInfo = {
                        ...reassignInfo,
                        "reassignCmRecord":    true,
                        "reassignTo":          cmType.loginApprWpAssignee,
                        "reassignToCcLoginId": cmType.loginApprWpCcEmail
                    };
                } else {
                    reassignInfo = {
                        ...reassignInfo,
                        "reassignCmRecord": false
                    };
                }
                break;
            case "WA":
                if (!this.isNullOrEmpty(cmType.loginApprWclAssignee)) {
                    reassignInfo = {
                        ...reassignInfo,
                        "reassignCmRecord":    true,
                        "reassignTo":          cmType.loginApprWclAssignee,
                        "reassignToCcLoginId": cmType.loginApprWclCcEmail
                    };
                } else {
                    reassignInfo = {
                        ...reassignInfo,
                        "reassignCmRecord": false
                    };
                }
                break;
            default:
                break;
        }
        return reassignInfo;
    }

    processToNextStatus(approvalOrLoginId) {
        // saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
        //     this.requireGroupForProcess = false;
        //     let cmsn = this.domain.getCmRecord().cmsn;
        //     this.lockCm(cmsn);
        //     let reassignInfoForProcess = this.getReassignInfoForProcess();
        //     let params = {
        //         "cmsn":              cmsn,
        //         "businessUnit":      this.userData.businessUnit,
        //         "conditions":        this.getListQueryConditions(),
        //         "approvalOrLoginId": approvalOrLoginId,
        //         ...reassignInfoForProcess
        //     };
        //     this.changeManagementService.processToNextStatus(params).then(data => {
        //         if (data.validationFailed) {
        //             this.handleProcessValidationErrors(data.message);
        //         } else if (data.approvalOrLoginIdRequired) {
        //             this.nextTaskAfterApprovalGroupFindFormClickOk = "PROCESS";
        //             let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.domain.getCmRecord().cmSupplier, this.domain.getCmRecord().siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
        //             openPersonApprovalGroupModal( this, "SINGLE_LOGIN_OR_APPROVAL_GROUP", false, false, supplierRestObj);
        //         } else if (data.message) {
        //             let message = data.message;
        //             if (data.message == "THE_CM_TYPE_REQUIRES_THAT_ALL_LINKED_CA_BE_CLOSED_PRIOR_TO_CLOSING_CM_RECORD") {
        //                 message = this.getVariMessage(message).replace("%1%", this.domain.getCmRecord().caNum);
        //             }
        //             this.showWarningMessage(message);
        //         } else {
        //             this.saveDataCompleted(data.cmData, data.cmListRow, false);
        //             this.scope.$broadcast( this.BROADCAST_MESSAGES.CM_RECORD_CHANGED );
        //             this.navigateToTabBasedOnStatus();
        //         }
        //         this.unlockCm(cmsn);
        //     });
        // });
        // To-do Implement
    }

    approvalGroupFindFormGridClickOK(approvalOrLoginId) {
        // if (this.nextTaskAfterApprovalGroupFindFormClickOk == "PROCESS") {
        //     this.processToNextStatus(approvalOrLoginId);
        //     this.nextTaskAfterApprovalGroupFindFormClickOk = "";
        // }
        // TO-Do Implement
    }

    navigateToTabBasedOnStatus(): void {
        if (this.getCmRecordToRead().cmStatus == "WA") {
            this.navigateToApproval();
        } else if (this.getCmRecordToRead().cmStatus == "WCL") {
            this.navigateToClosure();
        }
    }

    handleProcessValidationErrors(message): void {
        let errorAndWarningMessageObj = this.handleValidationErrors(message, true);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];

        this.isUserAcceptedWarning(errorMessage, null); // only show prevent messages
    }

    isViewOnlyUIConfig(): boolean {
        return lodash.get(this, 'userData.menuAccessMap.CMfrmCmType1135.accessType', null) != 'E';
    }

    validateRequiredCustomFields(viewList: string[] = []): boolean {
        let isValid = true;
        let invalidCustomElements = [];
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

    getInvalidCustomElements(viewName, invalidCustomElements): void {
        this[viewName].forEach(element => {
            if (!this.isElementValid(element)) {
                invalidCustomElements.push(element.label);
            }
        });
    }

    isElementValid(element): boolean {
        let isValid: boolean = true;
        if (element.isCustomElement && element.isRequired  && isNullOrEmpty(this.customElementData[element.bindValue])) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.focusId = element.id;
            isValid = false;
        }
        return isValid;
    }

    prepareErrorMessageForCustomElements(invalidCustomElements): string {
        let errorMessage = '';
        invalidCustomElements.forEach(key => {
            let str = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD");
            errorMessage += str.replace("%1%", this.getVariMessage(key)) + '\n';
        });
        return errorMessage;
    }

    showErrorMessageForInvalidFields(errorMessage): void {
        this.showWarningMessage(errorMessage)
            .then(() => this.doFocus());
    }

    handleValidationErrors(message: string, ignoreUiElements?) {
        let notFoundFields = [];
        let invalidFields = [];
        let errors = JSON.parse(message);

        Object.keys(errors).forEach(key => {
            if (errors[key] == 'V' || errors[key] == 'N') {
                if (!ignoreUiElements && this.lookUpUIElementById[key]) {
                    this.lookUpUIElementById[key].drawRedBorder = true;
                }
                invalidFields.push(key);
            } else {
                notFoundFields.push(key);
            }
        });
        return this.getPreventOrWarningMessages(invalidFields, notFoundFields);
    }

    getPreventOrWarningMessages(invalidFields: string[], notFoundFields: string[]) {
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
            if (key == 'cmPo') {
                errorMessage += this.getVariMessage("PLEASE_ENTER_VALID_PO_NUMBER_AND_LINE_AND_RELEASE_COMBINATION") + '\n';
            } else {
                errorMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
            }
        });
        return errorMessage;
    }

    prepareWarningMessage(notFoundFields: string[]): string {
        let warningMessage = '';
        this.focusId = notFoundFields[0];
        notFoundFields.forEach(key => {
            if (key == 'cmPo') {
                warningMessage += this.getVariMessage("DO_YOU_WISH_TO_CONTINUE_PO_NUMBER_AND_LINE_AND_RELEASE_NOT_ON_FILE") + '\n';
            } else {
                let str = this.getVariMessage("DO_YOU_WISH_TO_CONTINUE_VALUE_IS_NOT_ON_FILE");
                warningMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
            }
        });
        return warningMessage;
    }

    isUserAcceptedWarning(errorMessage: string, warningMessage: string) {
        if (!isNullOrEmpty(errorMessage)) {
            this.showErrorMessageForInvalidFields(errorMessage);
            return Promise.resolve(false);
        } else if (!isNullOrEmpty(warningMessage)) {
            return this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    return Promise.resolve(true);
                } else {
                    this.doFocus();
                    return Promise.resolve(false);
                }
            });
        }
    }

    getDisplayLabel(key: string) {
        let displayLabelOfAllValidationRequiredField = this.getAllValidationRequiredFieldWithDisplayLabel();
        return displayLabelOfAllValidationRequiredField[key];
    }

    getAllValidationRequiredFieldWithDisplayLabel() {
        return {
            'cmSummary':              'CM_SUMMARY',
            'cmPo':                   'PO_NUMBER',
            'cmSupplier':             'SUPPLIER',
            'siteCode':               'SITE_CODE',
            'cmPn':                   'PART_NUMBER',
            'cmProgramcode':          'PROGRAM_CODE',
            'cmProject':              'PROJECT',
            'cmContract':             'CONTRACT',
            'customerNumber':         'CUSTOMER',
            'owner':                  'OWNER',
            'dueDate':                'DATE_DUE',
            'category':               'CATEGORY_CODE',
            'changeClassification':   'CHANGE_CLASSIFICATION',
            'changeDisposition':      'CHANGE_DISPOSITION',
            'changePriority':         'CHANGE_PRIORITY',
            "changeDescComment":      'CHANGE_DESC',
            "reasonForChangeComment": 'REASON_FOR_CHANGE',
            "dmNum":                  'DM_NUMBER'
        };
    }

    isTrueValue(value): boolean {
        if (value == 'T') {
            return true;
        }
        if (value == 'F') {
            return false;
        }
        return value;
    }

    createCa() {
        let propertyMap = {
            "modLinkSn":     "cmsn",
            "caSummary":     "cmSummary",
            "caSupplier":    "cmSupplier",
            "siteCode":      "siteCode",
            "caPn":          "cmPn",
            "caPnRev":       "cmPnRev",
            "caSupPn":       "cmSupPn",
            "mfgPartNumber": "mfgPartNumber",
            "caContract":    "cmContract",
            "caProject":     "cmProject",
            "caProgramCode": "cmProgramcode",
        };

        let lines = this.prepareCaLines();

        let copiedRecord = this.getCmRecordToRead();
        let params = {
            "parentRecord":        copiedRecord,     //Object from where you want to copy data to CA identification
            "parentLines":         lines,       //Object(s) from where you want to copy data to CA Discrepancy
            "propertyMap":         propertyMap,      //Map which map properties of two module
            "currentModule":       'CM',           //Module in which you are currently in
            "letterFieldName":     'cmsn',    //Filed name of letter eg: ncLetter, chLetter
            "allowLetterSelect":   false,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":         lines[0],     //allowLetterSelect is false than set the current line as default line
            "moduleFk":            this.domain.getCmType().cmTypePk,
            "moduleRev":           this.domain.getCmType().typeRev,
            "moduleName":          "CM",
            "moduleSn":            copiedRecord.cmsn,
            "screenName":          "cmProcessing",
            "skipLetterSelection": true,
        };

        this.lockCm(this.domain.getCmRecord().cmsn).then(data => {
            if (this.domain.lockedSnInCurrentSession == this.domain.getCmRecord().cmsn
                && !this.domain.currentRecordLockedByOther) {
                // this.findFormLoaded.linkedCaCreation = true;
                // this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
                //     openLinkedCaCreationPrompt(this, params);
                // }, 0);
                // TO-DO linkedCaCreation Implement
            } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.showMessageBox("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    canCreateCa (): boolean {
        return !(this.isScreenReadOnly() ||
                lodash.get(this.domain.getCmType(), "cmStyle", "" ) == "engineeringChangeRequest" ||
                lodash.get(this.domain.getCmRecord(), "caNum", null) != null ||
                lodash.get(this.domain.getCmType(), "usingCaTrace", "F" ) != "T" ||
                lodash.get(this.domain, "cmPwadmin.allowCaDocumentCreation", "F") != "T" ||
                lodash.get(this.domain.getCmRecord(), "cmStatus", "") != "WP");
    }

    prepareCaLines() {
        let shouldTransferText = lodash.get(this.domain.getCmType(), "transferTextGenCA", "F" ) == "T";
        let discrepSourceMtsn = shouldTransferText ? lodash.get(this.domain.getCmRecord(), "changeDescMtsn", 0) : 0;
        let attachmentGrp = shouldTransferText ? lodash.get(this.domain.getCmRecord(), "changeDescAttachGrp", 0) : 0;

        let lineItem = {
            "discrepSourceMtsn":   discrepSourceMtsn,
            "discrepSourceBU":     this.userData.businessUnit,
            "discrepSourceModule": "CM",
            "attachmentGrp":       attachmentGrp,
            "cmsn":                lodash.get(this.domain.getCmRecord(), "cmsn", 0),
            "businessUnit":        this.domain.getCmRecord().businessUnit
        };
        return [ lineItem ];
    }

    getUserCanViewPage ( thisScope, screen ) {
        return ( !thisScope.objectIsEmpty( screen ) && screen.accessType != 'N' );
    }

    allowReverse() {
        let row = this.domain.getCmRecord();
        if (!row) {
            return false;
        }
        if (this.domain.currentRecordLockedByOther) {
            return false;
        }
        if (row.cmStatus === 'NEW' || row.cmStatus === 'VD') {
            return false;
        }

        let cmType = this.domain.getCmType();
        if ((this.domain.cmPwadmin.alwReverseRevisionClose !== 'T' || lodash.get(cmType, "alwRvrsFromCls", 'F') !== 'T') && row.cmStatus === 'CLS') {
            return false;
        }

        let tabList = [ 'list', 'actionhistory', 'closure', 'approvals', 'processing' ];
        if (this.domain.cmPwadmin.alwReverseRevisionOther === 'T' && row.cmStatus === 'WCL' && !this.checkCurrentPage(tabList.splice(0, 3))) {
            return true;
        }
        if (this.domain.cmPwadmin.alwReverseRevisionOther === 'T' && row.cmStatus === 'WA' && !this.checkCurrentPage(tabList.splice(0, 4))) {
            return true;
        }
        if (this.domain.cmPwadmin.alwReverseRevisionOther === 'T' && row.cmStatus === 'WP'  && !this.checkCurrentPage(tabList)) {
            return true;
        }
        if ( this.domain.cmPwadmin.alwReverseRevisionClose === 'T' && row.cmStatus === 'CLS' &&
                !this.checkCurrentPage(tabList.splice(0, 2)) && lodash.get(cmType, "alwRvrsFromCls", 'F') === 'T' ) {
            return true;
        }
        return false;
    }

    checkCurrentPage(list) {
        let response = false;
        list.forEach(pageName => {
            if (this.uiRouter.globals.current.name.includes(pageName)) {
                response = true;
            }
        });
        return response;
    }

    reverseClicked() {
        if (this.isEditingRecord()) {
            this.showMessageBox("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        // this.documentReversalCmStatus = this.targetCmStatusForPage();
        // if (this.documentReversalCmStatus) {
        //     this.documentReversalComment = "";
        //     this.documentReversalAskComments = this.domain.getCmType() && this.domain.getCmType().rvrsCmntPrmpt === 'T';
        //     //angular.element('#documentReversalMess').modal('show');
        //     showModal('#documentReversalMess');
        // } To-Do IMplement
    }

    documentReversalClickRestore() {
        //this.documentReversalComment = "";
    }

    documentReversalClickOk() {
        // if (this.domain.getCmType() && this.domain.getCmType().rvrsCmntPrmpt === 'T'
        //     && this.domain.getCmType().forceReverseComment === 'T' && this.documentReversalComment.trim() === '') {
        //     this.showMessageBox("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
        //         setTimeout(() => {
        //             this.reverseCommentEditorInstance.focus();
        //         }, 0);
        //     });
        //     return;
        // }
        // angular.element('#documentReversalMess').modal('hide');
        // this.reverseCmRecord();
        // TO-DO Implement
    }

    getEditorConfigDocRev() {
        // let editorConfig = this.getDefaultHtmlEditorConfig();
        // editorConfig.height = 300;
        // editorConfig.readOnly = 'false';
        // editorConfig.bindingOptions = {
        //     "value":    'vm.documentReversalComment',
        //     "readOnly": 'false',
        //     "disabled": 'false'
        // };
        // editorConfig.onInitialized = (e) => {
        //     this.reverseCommentEditorInstance = e.component;
        // };
        // return editorConfig;
        // TO-Do
    }

    targetCmStatusForPage() {
        if (this.checkCurrentPage([ 'identification' ])) {
            return 'NEW';
        } else if (this.checkCurrentPage([ 'processing' ])) {
            return 'WP';
        } else if (this.checkCurrentPage([ 'approvals' ])) {
            return 'WA';
        } else if (this.checkCurrentPage([ 'closure' ])) {
            return 'WCL';
        } else {
            return null;
        }
    }

    reverseCmRecord() {
        // let params = {
        //     "cmsn":         this.domain.selectedCmListRow.cmsn,
        //     "businessUnit": this.domain.selectedCmListRow.businessUnit
        //         ? this.domain.selectedCmListRow.businessUnit
        //         : this.userData.businessUnit,
        //     "reverseToStatus": this.documentReversalCmStatus,
        //     "comments":        this.documentReversalComment,
        //     "conditions":      this.getListQueryConditions()
        // };
        // this.changeManagementService.reverseCmRecord(params).then( data => {
        //     if ( data.message ) {
        //         this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     } else {
        //         this.saveDataCompleted(data.cmData, data.cmListRow, false);
        //         this.scope.$broadcast( this.BROADCAST_MESSAGES.CM_RECORD_CHANGED );
        //     }
        // } ); TO-DO
    }

    canReassign() {
        return (
            this.domain.cmPwadmin && this.domain.cmPwadmin.alwReassign == 'T' &&
            this.domain.selectedCmListRow && this.domain.selectedCmListRow.cmsn > 0 &&
            !this.isEditingRecord() && this.isReassignAuthorOnly()
        );
    }

    isReassignAuthorOnly() {
        return (
            this.domain.getCmType() &&
            this.domain.getCmType().limitReassignToAuthor &&
            (
                this.domain.getCmType().limitReassignToAuthor != "T" ||
                this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.domain.getCmRecord().cmInspector, this.enums.MODULE_NAME.CM)
            )
        );
    }

    getDefaultContacts( cmRecord) {
        if ( cmRecord && cmRecord.cmSupplier ) {
            let params = {
                "supplier":     cmRecord.cmSupplier,
                "siteCode":     this.isNullOrEmpty( cmRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : cmRecord.siteCode,
                "businessUnit": cmRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    showModal('#warningMessCm');
                } else {
                    if (data.data.contactList.length > 0) {
                        this.domain.defaultContacts[0] = data.data.contactList[0];
                        if (data.data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    reassignCmPrompt() {
        let cmRecord = this.domain.getCmRecord();
        let cmType = lodash.cloneDeep(this.domain.cmData.cmType);
        // if (!this.isNullOrEmpty(cmRecord.cmsn)) {
        //     this.lockCm(cmRecord.cmsn).then(() => {
        //         if (this.getRecordLockedInCurrentSession() == cmRecord.cmsn) {
        //             let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, cmRecord.cmSupplier, cmRecord.siteCode, true, true, true);
        //             this.timeout(() => {
        //                 angular.element('#reassignModel').modal('show');
        //                 openReassignModal(cmType, this, "CM", false, supplierRestObj);
        //             }, 0);
        //         }
        //     });
        // } To-DO Implement.
    }

    reassignCm(newWhoResp, reassignComntText, ccLoginId) {
        let cmRecord = this.domain.getCmRecord();
        if (!isNullOrEmpty(cmRecord.cmWhoResp) && cmRecord.cmWhoResp == newWhoResp) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            showModal("#warningMessCm")
            this.cancelReassignModal();
        } else if (!isNullOrEmpty(cmRecord.cmsn)) {
            let params: ReassignCmRequestDTO = {
                "cmsn":                cmRecord.cmsn,
                "businessUnit":        cmRecord.businessUnit,
                "newCmWhoResp":        newWhoResp,
                "ccLoginId":           ccLoginId ? ccLoginId : "",
                "reassignCommentText": reassignComntText ? reassignComntText : null,
                "conditions":          this.getListQueryConditions()
            };
            this.changeManagementService.reassignCmRecord(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.cmData) {
                    let message = this.vari[0].CM_REASSIGNED_TO + " " + data.cmData.cmRecord.cmWhoResp;
                    this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.setCmData(data.cmData);
                    this.domain.setSelectedListRow(data.cmData.cmRecord);
                    this.domain.currentGridResults[this.domain.currentCmRecordIndex] = data.cmData.cmRecord;
                    this.domain.setHeaderInfo(data.cmData.cmRecord);
                    this.domain.dispatchEvent("CM_RECORD_CHANGED");
                }
                this.cancelReassignModal();
            });
        } else {
            this.cancelReassignModal();
        }
    }

    cancelReassignModal(): void {
        this.unlockCm(this.domain.getCmRecord().cmsn);
    }

    allowPrintReport(): boolean {
        return this.domain.allSelectedCmListRows && this.domain.allSelectedCmListRows.length > 0;
    }

    openReportModal(): void {
        this.processReport = {
            'reportOption':            'selectedCurCm',
            'printRelatedAttachments': false,
            'headerImage':             true
        };
        this.cmReportOptionChanged();
        showModal("#processReport")
    }

    cmReportOptionChanged() {
        // this.reportTypeList = [];
        // if (this.processReport.reportOption == "listOfAllCm") {
        //     this.reportTypeDisable = true;
        //     this.processReport.printRelatedAttachments = false;
        //     this.printRelAttachDisable = true;
        //     this.processReport.reportType = null;
        // } else {
        //     this.reportTypeDisable = false;
        //     this.printRelAttachDisable = false;
        //     this.setCmTypeToCmProcessReportType();
        // }
        // TO-DO
    }

    setCmTypeToCmProcessReportType() {
        // this.getCmReportTypeByBU().then(()=> {
        //     if (this.objectIsEmpty(this.cmTypeToCmProcessReportList)) {
        //         let params = {
        //             "businessUnit": this.userData.businessUnit
        //         };
        //         this.changeManagementService.getCmTypeToRptTypeRelList(params).then(data => {
        //             if (data.message) {
        //                 this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //             } else {
        //                 this.cmTypeToCmProcessReportList = data.cmTypeToCmProcessReportList;
        //                 this.filterReportSetup();
        //             }
        //         });
        //     } else {
        //         this.filterReportSetup();
        //     }
        // });TO-DO
    }

    filterReportSetup() {
        // this.reportTypeList = this.cmProcessReportTypeList.map(item => item.cmRptType);
        // if (this.processReport.reportOption == "selectedCurCm") {
        //     let reportTypeRelList = this.getReportTypeRelListForCurrentlySelectedCm();
        //     if (reportTypeRelList != null && reportTypeRelList.length > 0) {
        //         this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item));
        //     }
        // }

        // if (this.reportTypeList != null && this.reportTypeList.length > 0
        //     && (!this.processReport.reportType
        //          || (this.processReport.reportType
        //             && this.reportTypeList.indexOf(this.processReport.reportType) < 0)
        //     )) {
        //     this.processReport.reportType = this.reportTypeList[0];
        // } TO-DO
        this.cmProcessReportTypeChanged();
    }

    cmProcessReportTypeChanged() {
        // let processReportSetup = this.cmProcessReportTypeList.find(item => item.cmRptType == this.processReport.reportType);
        // this.cmProcessReport = processReportSetup ? processReportSetup : {};
        // TO-DO
    }

    downloadReport () {
        // angular.element('#processReport').modal('hide');
        // downloadFileFromServer('PUT', 'cm/cmProcessReport', this.prepParamsForReport());
        // TO-DO
    }

    prepParamsForReport() {
        // let params = {
        //     ...this.processReport,
        //     'businessUnit': this.userData.businessUnit
        // };
        // if (this.processReport.reportOption == "selectedCurCm") {
        //     params.cmsnList = [];
        //     if (this.domain.selectedCmListRow && this.domain.selectedCmListRow.cmsn) {
        //         params.cmsnList.push(this.domain.selectedCmListRow.cmsn);
        //     }
        // } else if (this.processReport.reportOption == "selectedCm") {
        //     let selectedRows = this.domain.allSelectedCmListRows;
        //     params.cmsnList = selectedRows.map(item => item.cmsn);
        // } else if (!this.processReport || !this.processReport.reportOption) {
        //     params.cmsn = this.cmsn;
        // } else {
        //     params.cmsnList = this.domain.originalCmGridData.map(item => item.cmsn);
        // }
        // params.cmsn = this.cmsn;
        // return params; TO-DO
    }

    getCmReportTypeByBU() {
        // let deferred = this.$q.defer();
        // if (this.objectIsEmpty(this.cmProcessReportTypeList)) {
        //     let params = {
        //         "businessUnit": this.userData.businessUnit
        //     };
        //     this.changeManagementService.getCmProcessReportTypeList(params).then(data => {
        //         if (data.message) {
        //             this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //             deferred.reject();
        //         } else {
        //             let tempCmProcessTypeList = [];
        //             if (data.cmProcessReportList) {
        //                 tempCmProcessTypeList = data.cmProcessReportList.sort((a, b) => a.cmRptTypeOrder - b.cmRptTypeOrder);
        //             }
        //             this.cmProcessReportTypeList = tempCmProcessTypeList;
        //             this.cmProcessReportTypeList.sort((a, b) => (a.cmRptType > b.cmRptType) ? 1 : -1);
        //             deferred.resolve();
        //         }
        //     });
        // } else {
        //     deferred.resolve();
        // }

        // return deferred.promise; TO-DO
    }

    getReportTypeRelListForCurrentlySelectedCm() {
        // let selectedCmType = [];
        // selectedCmType.push(this.domain.cmData.cmType.type);
        // let reportTypeRelListForCurCm = this.cmTypeToCmProcessReportList
        //     .filter(item => selectedCmType.includes(item.cmType))
        //     .map(item => item.cmRptType);
        // return reportTypeRelListForCurCm; TO-DO
    }

    scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            dataGrid.pageIndex(pageIndex);
        }
    }

    isClsAssignedToUser(cmRecord, cmType): boolean {
        return (cmType && cmType.restrictCls && cmType.restrictCls == "T" &&
         cmRecord && cmRecord.cmWhoResp &&
         !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, cmRecord.cmWhoResp, this.enums.MODULE_NAME.CM));
    }

    drilldownRevisedBy() {
        if ( this.isFromUIConfig ) {
            return;
        }
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.vari[0].REVISED_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.getCmRecord().whoModified,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    isNullOrEmpty(field: any): boolean {
        return isNullOrEmpty(field);
    }
}

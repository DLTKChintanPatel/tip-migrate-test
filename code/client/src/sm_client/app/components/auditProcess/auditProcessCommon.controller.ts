import $log from 'hlog';
import lodash from 'lodash';
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { AmRecordAndDescriptionDTOModified, AuditProcessDomain } from "./auditProcess.domain";
import { AuditProcessService } from "./auditProcess.service";
import { dateToFrmtDate, dateToFrmtDateDetailed, frmtDateDetailedToDate, frmtDateToDate, dateToFrmtDateDetailedWithoutAmPm } from '../../utils/dateUtils';
import { firstValueFrom } from '../../utils/observableUtils';
import { AuditListResultDTO } from '../../common/dataservice/dto/auditListResultDTO.model';
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from '../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { RecordLockingRequestDTO } from '../../common/dataservice/dto/recordLockingRequestDTO.model';
import { isNullOrEmpty } from '../../utils/objectUtils';
import { InfoDrillDownType } from '../../common/dataservice/dto/infoDrilldownRequestDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipZoomMemoFormComponent } from '../common/tipZoomMemoForm/tipZoomMemoForm.component';
import { ElementSpecificDataDTO } from '../../common/dataservice/dto/elementSpecificDataDTO.model';
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from '../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { CustomElementDTO } from '../../common/dataservice/dto/customElementDTO.model';
import { CustomElementGetRequestDTO } from '../../common/dataservice/dto/customElementGetRequestDTO.model';
import { NotificationService } from '../../common/notification/notification.service';
import { AmTypeDomain } from '../auditAdministration/amType/amType.domain';
import { LocationCodeRequestDTO } from '../../common/dataservice/dto/locationCodeRequestDTO.model';
import { FactoryCodeListRequestDTO } from '../../common/dataservice/dto/factoryCodeListRequestDTO.model';
import { BaseRequestDTO } from '../../common/dataservice/dto/baseRequestDTO.model';
import { AmCustomDataGetRequestDTO } from '../../common/dataservice/dto/amCustomDataGetRequestDTO.model';
import { AmCustomData } from '../../common/dataservice/domain/amCustomData.model';
import { MemoRequestDTO } from '../../common/dataservice/dto/memoRequestDTO.model';
import { EnableCustomDataCaptureRequestDTO } from '../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model';
import { AmCustomDataSaveRequestDTO } from '../../common/dataservice/dto/amCustomDataSaveRequestDTO.model';
import { viewAllocationsState } from '../temperatureControlledMaterial/viewAllocations/viewAllocations.state';
import { uiLayoutUtils } from '../../utils/uiLayoutUtils';
import { RecordLockStatusDTO } from '../../common/dataservice/dto/recordLockStatusDTO.model';
import { ViewChild } from '@angular/core';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { Subscription } from 'rxjs';
import { PopupAdditionalParamsType } from '../tipBasicComponents/tip-popup/tip-popup.component';
import { AmRecord } from '../../common/dataservice/domain/amRecord.model';

export class AuditProcessCommonController extends BaseComponentController {
    isAmSchedulingDisabled: boolean;
    customElementData: any = {};
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    adminDrawerView: TipQaUiElement[] = [];
    isFromAmUIConfig: boolean;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    amTypeDomain: AmTypeDomain;
    zoomMemoForm: TipZoomMemoFormComponent;
    zoomElement: TipQaUiElement;
    recordLockIsProcessing: boolean;
    
    constructor(public name: string, 
        public auditProcessService: AuditProcessService,
        public domain: AuditProcessDomain,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
        if (this.userData.menuAccessMap.AMfrmAmType472 && this.userData.menuAccessMap.AMfrmAmType472.accessType) {
            this.domain.userHasViewAccessAmType = this.userData.menuAccessMap.AMfrmAmType472.accessType == 'E' ? true : false;
        } else {
            this.domain.userHasViewAccessAmType = true;
        }
        this.recordLockIsProcessing = false;
    }

    setPwadmin() {
        if (!this.domain.amPwadmin) {
            return firstValueFrom(this.auditProcessService.getAMPwadmin()).then(data => {
                $log.info('get AMPWADMIN: ', data);
                if (data.message) {
                    this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                } else {
                    this.domain.setAmPwadmin(data.pwadmin);
                    this.isAmSchedulingDisabled = true;
                    if (this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwCreateSchedAudit == "T") {
                        this.isAmSchedulingDisabled = false;
                    }
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    setHeaderInfo(rowData: AuditListResultDTO) {
        if (rowData) {
            this.domain.sequenceNumber = rowData.amsn;
            this.domain.revision = rowData.revision;
            this.domain.auditType = rowData.auditType;
            this.domain.auditStatus = rowData.auditStatus;
            this.domain.businessUnit = rowData.businessUnit;
            this.domain.assignedTo = rowData.assignedTo;
            this.domain.dateAuditDue = dateToFrmtDate(rowData.scheduledDate);
        }
    }

    clearHeaderInfo() {
        this.domain.sequenceNumber = null;
        this.domain.revision = null;
        this.domain.auditType = "";
        this.domain.auditStatus = "";
        this.domain.businessUnit = "";
        this.domain.assignedTo = "";
        this.domain.dateAuditDue = "";
    }

    navigateToIdentification(params) {
        this.tipSharedService.uiRouter.stateService.go('app.auditprocess.auditidentification', params);
    }

    async setRecord(record) {
        await this.setHeaderInfo(record);
        await this.domain.setSelectedListRow(record);
        await this.domain.setAuditIdentificationParams(record);
        await this.domain.setAuditResultsParams("");
    }

    lockAuditRecord(amsn: number): Promise<RecordLockStatusDTO> {
        if (this.domain.lockedSn != this.domain.amRecord.amsn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            return this.lockAudit(amsn).then((result)=>{
                this.recordLockIsProcessing = false;
                return result;
            });
        } else {
            return Promise.resolve(null);
        }
    }

    lockAudit(lockSn: number) {
        if (lockSn) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "AM"
            };
            return firstValueFrom(this.auditProcessService.lockRecord(params)).then( result => {
                if ( result && result.lockStatus) {
                    if (result.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.lockStatus);
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("AM", lockSn).then(() => {
                                        return result.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return result.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(lockSn, false);
                        }
                    } else {
                        this.updateLockStatus(0, true);
                    }

                    return result.lockStatus;
                }
                return null;
            });
        }
    }

    subscribeRecordLockUpdate(record: AmRecordAndDescriptionDTOModified) {
        if (this.notificationService) {
            if (record && record.amsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("AM" + record.amsn + this.userData.businessUnit, this);
            }
            this.notificationService.subscribe("AM" + record.amsn + this.userData.businessUnit, this);
        }
    }

    canEditThisRecord(record: AmRecordAndDescriptionDTOModified) {
        let setup = this.domain.amPwadmin;
        let currentLoginId = this.userData.loginId;
        return !(record && setup && currentLoginId && record.amsn && setup.alwAssignedToEditOnly == 'T' && currentLoginId != record.assignedTo);
    }

    loadAndPopulateCodesInDomain() {
        this.loadLocationCodes();
        this.loadFactoryCodes();
        this.loadFracasIdentifier();
    }

    loadLocationCodes() {
        let params: LocationCodeRequestDTO = {
            "appliesToAm":  "T",
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.locationCodes && this.domain.locationCodes.length <= 0) {
            return this.auditProcessService.getLocationCodeList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.locationCodes = data.locationCodesStringList;
                }
            });
        }
    }

    loadFactoryCodes() {
        let params: FactoryCodeListRequestDTO = {
            "appliesToAm":  "T",
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.factoryCodes && this.domain.factoryCodes.length <= 0) {
            return this.auditProcessService.getFactoryCodeList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.factoryCodes = data.factoryCodesStringList;
                }
            });
        }
    }

    loadFracasIdentifier() {
        let params: BaseRequestDTO = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        if (this.domain.fracasIdentifierList && this.domain.fracasIdentifierList.length <= 0) {
            return this.auditProcessService.getFracasIdentifierList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.fracasIdentifierList = data.fracasIdentifierStringList;
                }
            });
        }
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther = true;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
            this.handleRecordLockForSameUserOnNotificationArrived(data, "AM", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.tipSharedService.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.clearRecordChanged()
            });
        } else {
            this.domain.lockedByOther = false;
        }
    }

    clearRecordChanged() {
        this.domain.recordChanged = false;
    }

    addDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => {
                let findFormParams = {
                    "appliesTo": "AM"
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
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElement = lodash.cloneDeep(selectedElements[i]);
                    let newElementToAdd = this.prepareElementToDisplay(newElement, true, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.amTypeDomain.recordEdited = true;
                    this.amTypeDomain.saveDataDisable = false;
                }
            }
        }
    }

    /**Load custom element in screen */
    loadCustomElements(): Promise<void> {
        let auditType = this.domain.getAmType();
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     auditType.amTypeKey,
            "moduleRev":    auditType.typeRev,
            "moduleSn":     this.domain.amRecord ? this.domain.amRecord.amsn : 0,
            "businessUnit": this.domain.amRecord ? this.domain.amRecord.businessUnit : "",
            "moduleName":   "AM",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.auditProcessService.getAllCustomElements(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            let index = this.adminDrawerView.findIndex(element => element.id === data.elements[i].elementId);
                            if (index === -1) {
                                this.adminDrawerView.push(data.elements[i]);
                            }                           
                            this.prepareElementToDisplay(data.elements[i], this.tipSharedService.stateInfoService.getCurrentState().includes('amtypeuiconfig'), index === -1);
                        }
                    }
                }
            });
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(element: CustomElementDTO, isFieldsReadOnly: boolean, isAdminDrawerElement: boolean) {
        const elementToView: TipQaUiElement = element as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isFieldsReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;

        if (this.name == "auditIdentification") {
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value forcanFlowOver
            elementToView.orignalCanFlowOver = lodash.cloneDeep(elementToView.canFlowOver);
        }

        if (this.isFromAmUIConfig) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateAmType(this);
            };
        }

        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }
        
        if (this.name == "auditIdentification") {
            elementToView.isFlowOverIconVisible = true;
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
            elementToView.attachmentSettings = this.getAttachmentSettings(isFieldsReadOnly);
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }
        if(elementToView.elementType == 'datetime'){
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
            elementToView.startStampClickEvent = this.startStampClickEvent.bind(this);
        }
        if(isFieldsReadOnly){
            uiLayoutUtils.updateVlidationIconAndFlowOverIconStatus(elementToView, isAdminDrawerElement);
        }
        return elementToView;
    }

    startStampClickEvent(event?: Event,  element?: TipQaUiElement): void {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                    //this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
                    this.dataModified();
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                //this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
                this.dataModified();
            }
        }
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataModified();
    }
    
    getAttachmentSettings(isFieldsReadOnly: boolean) {
        let attachmentSetting = {
            "isViewOnly":          isFieldsReadOnly,
            "moduleType":          "AM",
            "canInsertAttachment": isFieldsReadOnly,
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
    loadCustomElementsData() {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId);
                }
            }
        }

        if (this.domain.amRecord && this.domain.amRecord.amsn && elementIdList.length > 0) {
            let params: AmCustomDataGetRequestDTO = {
                "elementId":    elementIdList,
                "amsn":         this.domain.amRecord.amsn,
                "screenName":   this.name,
                "businessUnit": this.domain.amRecord.businessUnit
            };
            return this.auditProcessService.getSavedCustomElementDataForAm(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
            });
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb: AmCustomData[]) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for (let value of this.lookUpUIElementById.values()) {
                    if ( dataFromDb[i].elementId == value.elementId ) {
                        switch ( value.elementType ) {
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
                                        value.memoTextOriginal = lodash.cloneDeep(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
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
                    }
                }
            }
        }
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn(mtsn: number) {
        let chParams: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'AM',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.auditProcessService.getMemoText(chParams)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation() {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let value of this.lookUpUIElementById.values()) {
            if (value.isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = (value.elementId) as number;
                spec.isRequired = value.isRequired ? "T" : "F";
                spec.canFlowOver = value.canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let auditType = this.domain.getAmType();
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          auditType.amTypeKey,
                "moduleRev":         auditType.typeRev,
                "moduleName":        "AM",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.auditProcessService.updateRecordsToElementsRelation(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    
    /**Save custom element data in DB*/
    saveCustomElementsData() {
        let dataToSave = this.createCustomElementDataDto();
        if (this.domain.amRecord.amsn) {
            let params: AmCustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "amsn":               this.domain.amRecord.amsn,
                "screenName":         this.name,
            };
            return firstValueFrom(this.auditProcessService.saveCustomElementDataForAm(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElementDataDto() {
        let customElementDataDTO = [];
        if (this.customElementData) {
            //TODO: Time duration element for AM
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
                    data.elementId = parseInt(key);
                    data.guiElementsFk = this.lookUpUIElementById.get(data.elementId).guiElementsPk;
                    switch (this.lookUpUIElementById.get(data.elementId).elementType) {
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
                            if (this.lookUpUIElementById.get(data.elementId).attachmentSettings && this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = this.customElementData[key] ? frmtDateDetailedToDate(this.customElementData[key], true) : null;
                            break;
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData[key], true) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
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

    checkRecordLockStatus(lockSn: number) {
        let previouslock = lodash.cloneDeep(this.domain.lockedByOther);
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "AM"
        };
        return firstValueFrom(this.auditProcessService.recordLockStatus(params)).then(data => {
            if (data) {
                if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    this.updateLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("AM", lockSn).then(() => {
                                    return data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return data;
                        });
                    } else {
                        this.updateLockStatus(lockSn, false);
                    }
                } else {
                    if(previouslock) {
                        this.domain.isRecordRefreshing = true;
                        this.domain.dispatchEvent("RECORD_REFRESHED");
                    }
                    this.updateLockStatus(0, false)
                }

                return data;
            }

            return null;
        });
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number) {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.auditProcessService.updateRecordLockWithNewSession(params)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.recordLock) {
                this.updateLockStatus(data.recordLock.lockSn, false);
            }
        });
    }

    updateLockStatus(lockSn: number, lockByOther: boolean) {
        this.domain.lockedSn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    markRecordChanged() {
        this.domain.recordChanged = true;
    }

    generateRecordLockInfoMessage(recordLockInfoObj) {
        let message = !isNullOrEmpty(recordLockInfoObj.recordLockMessage) ? this.getVariMessage(recordLockInfoObj.recordLockMessage) : this.vari[0].RECORD_LOCK_INFO_MESSAGE;
        message = message.replace('%1%', recordLockInfoObj.lockedBy);
        message = message.replace('%2%', recordLockInfoObj.lockedByName);
        message = message.replace('%3%', dateToFrmtDateDetailed(frmtDateToDate(recordLockInfoObj.dateLocked)));

        return message;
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

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    updateAmType(self: any) {
        // this is a placeholder method, the child class should implement this method
    }

    dataModified() {
        // this is a placeholder method, the child class should implement this method
    }

    setScreenViewOnly(value: boolean) {
        // this is a placeholder, this child class should implement this
    }

    setCaRequired(val) {
        this.domain.caRequired = val;
    }

    isReocredReadOnly(): boolean {
        if ( this.domain.lockedByOther || this.domain.isAuditReadOnly
            || ( this.domain?.getSelectedListRow()?.RStatus == "I")
            || (this.domain?.getSelectedListRow()?.businessUnit != this.userData.businessUnit)
            || (this.domain?.getSelectedListRow()?.assignedTo != this.userData.loginId && this.domain.getAmPwadmin() && this.domain.getAmPwadmin().alwAssignedToEditOnly == 'T'
            && !(this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.domain.getSelectedListRow().assignedTo, "AM")))
            || (this.domain?.getSelectedListRow()?.auditStatus == "C" && (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().editCompletedAudit == 'F') )) {
            return true;
        }
        return false;
    }

    openAmPopup(popupId: number, isScreenViewOnly: boolean, amRecord: AmRecord, isRequired: boolean, additionalParams: PopupAdditionalParamsType) : Promise<string> {
        return new Promise((resolve, reject) => {
            this.domain.tipPopupComponent.loadComponent().then((element) => {
                let params = {
                    popupId: popupId,
                    screenIsViewOnly : isScreenViewOnly,
                    moduleSn : amRecord.amsn,
                    record : amRecord,
                    isRequired : isRequired,
                    additionalParams: additionalParams ? additionalParams : {}	
                };
                element.openTipPopup(params);
                resolve('');
             });
        });
    }
}
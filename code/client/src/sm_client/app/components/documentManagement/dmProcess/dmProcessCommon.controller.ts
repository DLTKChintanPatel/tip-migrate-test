import $log from 'hlog';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessDomain } from "./dmProcess.domain";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { DmProcessService } from "./dmProcess.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { DmRecordGetResponseDTO } from "src/sm_client/app/common/dataservice/dto/dmRecordGetResponseDTO.model";
import { DmPwadmin } from "src/sm_client/app/common/dataservice/domain/dmPwadmin.model";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { isNullOrEmpty, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipQaUiElement, TipQaUiElementId } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import lodash from "lodash";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DmCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmCustomDataGetRequestDTO.model";
import { DmCustomData } from "src/sm_client/app/common/dataservice/domain/dmCustomData.model";
import { frmtDateDetailedToDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { DmCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmCustomDataSaveRequestDTO.model";
import { NcCustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomElementDataDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { ElementSpecificDataDTO } from "src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model";
import { DmRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmRecordGetRequestDTO.model";
import { LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { DmCreateAttachmentWithoutContentDTO } from "src/sm_client/app/common/dataservice/dto/dmCreateAttachmentWithoutContentDTO.model";
import { DmDocument } from "src/sm_client/app/common/dataservice/domain/dmDocument.model";
import { TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { GApprGroupsToLoginRel } from 'src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { getRestrictSupplierParamInfoObj, prepareSingularMessage } from 'src/sm_client/app/utils/tipUtils';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';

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
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    adminDrawerView = signal<TipQaUiElement[]>([]);
    refreshDataSource = signal<boolean>(false);
    customElementData = signal<any>({});
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    isFromUIConfiguration: boolean;
    goToApprovals: boolean;
    receiving: boolean;
    goingToStateWithoutSaving: string;
    userAcceptedAllWarnings = signal<boolean>(false);
    focusId: string;
    assignToTemp: string;
    loginIdContainer: string;
    screenIsViewOnly = signal<boolean>(false);
    isRecordLockProcessing: boolean = false;
    isLockWarningShowing: boolean = false;

    constructor(name: string, public domain: DmProcessDomain, tipSharedService: TipSharedService, public dmProcessService: DmProcessService,
        public notificationService: NotificationService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
	    if (!this.domain.startMs) {
            this.domain.startMs = tipSharedService.angularDataService.getStartMs();
        }
    }

    showWarningMessage(msg: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), MESSAGE_DIALOG_BOX.OK);
    }

    disObsoleteBtn(disFlag: boolean) {
        if(isNullOrUndefined(this.pwAdmin) && !isNullOrUndefined(this.domain.getPwadmin())){
            this.pwAdmin = this.domain.getPwadmin();
        }
        if ( (this.pwAdmin && this.pwAdmin.allowMarkObs == 'F') || disFlag) {
            this.domain.obsoleteDis.set(true);
        } else if ( (this.pwAdmin && this.pwAdmin.allowMarkObs == 'T') && !disFlag) {
            this.domain.obsoleteDis.set(false);
        }
    }

    checkRecordLockStatus(dmsn: number): Promise<RecordLockStatusDTO> {
        let previouslock = lodash.cloneDeep(this.domain.lockedByOther)
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       dmsn,
            "moduleCode":   "DM"
        };
        return firstValueFrom(this.dmProcessService.recordLockStatus(params)).then(data => {
            if (data) {
                if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), data);
                    this.updateLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show(this.getVariMessage("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("DM", dmsn).then(() => {
                                    return data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return data;
                        });
                    } else {
                        this.updateLockStatus(dmsn, false);
                    }
                } else {
                    this.domain.recordLockStatusMessage = '';
                    this.updateLockStatus(0, false);
                    if(previouslock) {
                        this.refreshSelectedRecord(false);
                    }
                }
                return data;
            }

            return null;
        });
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
                        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), data.lockStatus);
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
                        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), data.lockStatus);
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

    getDefaultContacts(dmData: ExtendedDmData): void {
        if (dmData && dmData.suppliers && dmData.suppliers.length > 0) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     dmData.suppliers[0].supplier,
                "siteCode":     isNullOrEmpty(dmData.suppliers[0].siteCode) ? this.userData.businessUnitObj.defaultSiteCode : dmData.suppliers[0].siteCode,
                "businessUnit": dmData.suppliers[0].businessUnit
            };
            this.dmProcessService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.defaultContacts.set([]);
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

     /**Called when user click on Add Data segment from AM Type setup */
     addDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => {
                let findFormParams = {
                    "appliesTo": "DM"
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
                    let newElementToAdd: TipQaUiElement = {};
                    newElementToAdd = this.prepareElementToDisplay(selectedElements[i]);
                    this.adminDrawerView.update(arr => [...arr, newElementToAdd]);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.domain.updateDmType();
                }
            }
        }
    }

    /**Load custom element in screen */
    loadCustomElements(): Promise<void> {
        const dmData = this.domain.dmData();
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     ((dmData.dmType) ? dmData.dmType.dmTypePk : 0),
            "moduleRev":    ((dmData.dmType.revision ) ? dmData.dmType.revision : 1),
            "moduleSn":     dmData.dmRecord ? dmData.dmRecord.dmsn : 0,
            "businessUnit": dmData.dmRecord.businessUnit ? dmData.dmRecord.businessUnit : this.userData.businessUnit,
            "screenName":   this.name,
            "moduleName":   "DM"
        };
        // this.customDataCaptureView = [];
        this.customElementData.set({});
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.dmProcessService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            let newElementToAdd: TipQaUiElement = {};
                            newElementToAdd = this.prepareElementToDisplay(data.elements[i]);
                            this.adminDrawerView.update(arr => [...arr, newElementToAdd]);
                        }
                    }
                }
            });
        }
    }

    updateCustomElementValidations(): void {
        if (this.lookUpUIElementById) {
            for (let value of this.lookUpUIElementById.values()) {
                if (value.isCustomElement) {
                    if ( this.name == "dmParentDocument") {
                        if (value.orignalCanFlowOver != value.canFlowOver) {
                            value.orignalCanFlowOver = value.canFlowOver;
                            this.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    protected isSegmentLabelEditAllowed(): boolean {
        return this.isFromUIConfiguration;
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
    prepareElementToDisplay(element: CustomElementDTO): TipQaUiElement {
        let elementToView: TipQaUiElement = element as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = this.isFromUIConfiguration;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        if (this.isSegmentLabelEditAllowed()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.isCustomElementUpdated = true;
                this.domain.updateDmType();
            };
        }

        if (this.name == "dmParentDocument") {
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value forcanFlowOver
            elementToView.orignalCanFlowOver = lodash.cloneDeep(elementToView.canFlowOver);
        }

        if (this.isFromUIConfiguration) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.domain.updateDmType();
            };
        }

        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        }

        if (this.name == "dmParentDocument") {
            elementToView.isFlowOverIconVisible = true;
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
        elementToView.dataSource = this.customElementData();
        elementToView.ngChangeEvent = this.dataUpdated.bind(this);
        elementToView.zoomMemoEvent = this.domain.openZoomMemoForm;
        // Bug #2599197: Allow setupEmptyTableCleanup to write the clean settled value back
        // to the customElementData signal so syncUiElementsWithDomainData picks up the clean
        // value instead of re-creating element objects with the pre-cleanup dirty value.
        elementToView.updateDataSignal = (key: string, val: any) => {
            this.customElementData.update(data => ({...data, [key]: val}));
        };
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData.update(data => ({...data, [elementToView.bindValue]: elementToView.defaultSelectedOption}));
        } else {
            this.customElementData.update(data => ({...data, [elementToView.bindValue]: null}));
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }
        return elementToView;
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataUpdated();
    }

    dataUpdated(): void {
        this.domain.saveDataDisable.set(false);
        this.domain.dmData.update(dmData => {
            dmData.dmRecord.docTitle = this.lookUpUIElementById.get("docTitle").dataSource["docTitle"];
            dmData.dmRecord.detailTaskPlanReq = this.lookUpUIElementById.get("detailTaskPlanReq").dataSource["detailTaskPlanReq"];
            return dmData;
        });
        //Lock the record
        this.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
    }

    getAttachmentSettings(isFieldsReadOnly: boolean = false): TipAttachmentSettings  {
        let attachmentSetting: TipAttachmentSettings = {
            "isViewOnly":          this.isFromUIConfiguration,
            "moduleType":          "DM",
            "canInsertAttachment": true,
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
    loadCustomElementsData(): Promise<void>  {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (let value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId);
                }
            }
        }

        const dmRecord = this.domain.dmData().dmRecord;
        if (dmRecord && dmRecord.dmsn && elementIdList.length > 0) {
            let params: DmCustomDataGetRequestDTO = {
                "elementId":    elementIdList,
                "dmsn":         dmRecord.dmsn,
                "businessUnit": dmRecord.businessUnit,
                "screenName":   this.name,
            };
            return firstValueFrom(this.dmProcessService.getSavedCustomElementDataForDM(params)).then(data => {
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
    assignCustomDataToElement(dataFromDb: DmCustomData[]): void {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for (let value of this.lookUpUIElementById.values()) {
                    if ( dataFromDb[i].elementId == value.elementId ) {
                        switch ( value.elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData.update(data => ({...data, [dataFromDb[i].elementId]: dataFromDb[i].textValue}));
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                        this.customElementData.update(current => ({...current, [dataFromDb[i].elementId]: data.text}));
                                        value.memoTextOriginal = lodash.cloneDeep(this.customElementData()[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementData.update(data => ({...data, [dataFromDb[i].elementId]: ""}));
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData.update(data => ({...data, [dataFromDb[i].elementId]: dataFromDb[i].numberValue}));
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData.update(data => ({...data, [dataFromDb[i].elementId]: frmtDateToDate(dataFromDb[i].dateValue)}));
                                break;
                            case 'timeControlled':
                                this.customElementData.update(data => ({
                                    ...data,
                                    [dataFromDb[i].elementId]: dataFromDb[i].elapsedTime,
                                    [dataFromDb[i].elementId + 'ev2']: frmtDateToDate(dataFromDb[i].startTime, true),
                                    [dataFromDb[i].elementId + 'ev3']: frmtDateToDate(dataFromDb[i].endTime, true)
                                }));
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
    getMemoTextByMtsn(mtsn: number): Promise<MemoResponseDTO> {
        let dmParams: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'DM',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.dmProcessService.getMemoText(dmParams)).then(data => {
            return data ? data : null;
        });
    }

    /**Save custom element data in DB*/
    saveCustomElementsData(): void {
        let dataToSave = this.createCustomElementDataDto();
        const dmsn = this.domain.dmData().dmRecord.dmsn;
        if (dmsn) {
            let params: DmCustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "dmsn":               dmsn,
                "screenName":         this.name,
            };
            this.dmProcessService.saveCustomElementDataForDM(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                }
            });
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElementDataDto(): NcCustomElementDataDTO[] {
        let customElementDataDTO: NcCustomElementDataDTO[] = [];
        const customData = this.customElementData();
        if (customData) {
            //TODO: Time duration element for AM
            const updates: Record<string, any> = {};
            for (var key in customData) {
                if (key.includes('ev2') && !customData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    updates[newKey] = "";
                }
                if (key.includes('ev3') && !customData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    updates[newKey] = "";
                }
            }
            if (Object.keys(updates).length > 0) {
                this.customElementData.update(data => ({...data, ...updates}));
            }

            const currentData = this.customElementData();
            for (key in currentData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data: NcCustomElementDataDTO = {};
                    data.elementId = parseInt(key);
                    data.guiElementsFk = this.lookUpUIElementById.get(data.elementId).guiElementsPk;
                    switch (this.lookUpUIElementById.get(data.elementId).elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = currentData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (currentData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = currentData[key];
                            if (data.memoText != this.lookUpUIElementById.get(data.elementId).memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById.get(data.elementId).attachmentSettings && this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(currentData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                            data.dateValue = currentData[key] ? frmtDateDetailedToDate(currentData[key], true) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = currentData[key + 'ev2']? this.frmtDateDetailedToDate( currentData[key + 'ev2'], true ) : null;
                            // data.endTime = currentData[key + 'ev3']? this.frmtDateDetailedToDate( currentData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = currentData[key]? this.frmtDateDetailedToDate( currentData[key], true ) : null;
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

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation() {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let value of this.lookUpUIElementById.values()) {
            if (value.isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = value.elementId as number;
                spec.isRequired = value.isRequired ? "T" : "F";
                spec.canFlowOver = value.canFlowOver ? "T" : "F";
                spec.segmentLabel = value.segmentLabel;
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          this.domain.dmData().dmType.dmTypePk,
                "moduleRev":         1,
                "moduleName":        "DM",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "businessUnit":      this.userData.businessUnit,
                "screenName":        this.name
            };
            this.dmProcessService.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.showWarningMessage(message);
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    listGridSelect(rowData: DmDocument, nav: boolean = false, override: boolean = false, ignoreRowDataUse = false): Promise<void> {
        if(this.domain.isFetchingDmRecord) {
            return;
        }
        $log.info('listGridSelect', rowData);
        const dmRecord = this.domain.dmData().dmRecord;
        if (rowData && (isObjectNullOrEmpty(dmRecord) || rowData.dmsn != dmRecord.dmsn || override)) {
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
            this.domain.isFetchingDmRecord = true;
            return firstValueFrom(this.dmProcessService.getDmRecord(request))
                .then(data => {
                    this.domain.isFetchingDmRecord = false;
                    if (data.message && data.messageType === 'WARNING' && ignoreRowDataUse) {
                        this.showWarningMessage(data.message);
                        this.navigate(['/app/dashboard']);
                        return;
                    } else if (!data.message || data.messageType === 'INFO' || data.messageType === 'WARNING') {
                        if (data.messageType === 'INFO') {
                            this.domain.screenViewOnly.set(true);
                            this.showWarningMessage(data.message);
                        } else {
                            this.domain.setScreenViewOnly(this.userData.menuAccessMap.DMfrmDmProcess646 && this.userData.menuAccessMap.DMfrmDmProcess646.accessType == "E" ? false : true);
                        }
                        self.domain.setDmData(data);
                        if (nav) {
                            this.navigate(['/app/documentmanagement/dmprocess/dmevaluation/dmparentdocument']);
                        }
                        if (this.goToApprovals) {
                            this.navigate(['/app/documentmanagement/dmprocess/dmapprovals']);
                        } else {
                            this.domain.dispatchEvent("SELECTED_ROW_CHANGED");
                        }
                        if(this.isDifferentBusinessUnit()) {
                            this.domain.setScreenViewOnly(true);
                        }
                    }
                });
        } else if (rowData && nav && this.domain.dmData().dmRecord) {
            this.navigate(['/app/documentmanagement/dmprocess/dmevaluation/dmparentdocument']);
        }
        return Promise.resolve();
    }

    //update selected row after unlock from another user.
    refreshSelectedRecord(shouldLock: boolean = true): void {

        let self = this;
        this.domain.isRecordRefreshing = true;

        const dmRecord = this.domain.dmData().dmRecord;
        let request: DmRecordGetRequestDTO = {
            "dmsn":         dmRecord.dmsn,
            "rowBu":        dmRecord.businessUnit,
            "businessUnit": self.userData.businessUnit,
            "loginId":      self.userData.loginId,
            "lockRecord":   shouldLock && self.userData.menuAccessMap.DMfrmDmProcess646.accessType === "E" ? true : false
        };
        this.dmProcessService.getDmRecord(request)
            .subscribe(data => {
                self.domain.clearDmData();
                if (!data.message || data.messageType === 'INFO' || data.messageType === 'WARNING') {
                    if (data.messageType === 'INFO') {
                        this.domain.screenViewOnly.set(true);
                        this.showWarningMessage(data.message);
                    } else {
                        this.domain.setScreenViewOnly(this.userData.menuAccessMap.DMfrmDmProcess646 && this.userData.menuAccessMap.DMfrmDmProcess646.accessType == "E" ? false : true);
                    }
                    self.domain.setDmData(data);
                    this.domain.dispatchEvent("SELECTED_ROW_CHANGED");
                    this.domain.dispatchEvent("RECORD_REFRESHED");

                    if(this.isDifferentBusinessUnit()) {
                        this.domain.setScreenViewOnly(true);
                    }
                }
            });
    }

    unlockDm(): void {
        //use copy data to ensure that the old record gets unlocked when creating new
        const copyDmData = this.domain.copyDmData();
        if (copyDmData && copyDmData.dmRecord && copyDmData.dmRecord.dmsn && !this.domain.screenViewOnly()) {
            let request: DmRecordGetRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "dmsn":         copyDmData.dmRecord.dmsn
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

    hasTypeEditAccess(): boolean {
        const dmData = this.domain.dmData();
        const isNewDocument = !dmData.dmRecord || !dmData.dmRecord.dmDocumentPk;
        return dmData.dmType && (this.userData.allowDenyMap.DMTypesEdit.includes(dmData.dmType.dmTypeCode) || isNewDocument);
    }

    loginIdFindFormClickOK(rows: LoginIdFindFormEvent): void {
        this.domain.loginIdFindFormOkMethod(rows);
    }

    uploadMultipleFilesAndGetAttachObjectWithDmrsn(attachedDocuments: AttachmentUploadDTO[]): Promise<{"uploadedAttachmentList": AttachmentUploadDTO[], "errorUploadingFiles": string[]}> {
        return new Promise((resolve) => {
            let uploadedAttachmentList: AttachmentUploadDTO[] = [];
            let errorUploadingFiles: string[] = [];
            let promiseList = [];
            if (attachedDocuments && attachedDocuments.length) {
                attachedDocuments.forEach(attachment => {
                    let promise;
                    if (!attachment.dmrsn) {
                        promise = this.uploadDmDocumentFileAndGetUploadedFileInfo(attachment.file).then(data => {
                            if (data.message) {
                                errorUploadingFiles.push(attachment.filename);
                            } else {
                                attachment.dmrsn = data.dmrsn;
                                uploadedAttachmentList.push(attachment);
                            }
                        });
                    } else {
                        uploadedAttachmentList.push(attachment);
                        promise = Promise.resolve(attachment);
                    }
                    promiseList.push(promise);
                });
            }
            Promise.all(promiseList).then(() => {
                resolve({ uploadedAttachmentList, errorUploadingFiles });
            });
        });
    }

    uploadDmDocumentFileAndGetUploadedFileInfo(file: File, documentStoredAs: DocumentStoredAsType = 'P'): Promise<DmCreateAttachmentWithoutContentDTO> {
        let businessUnit = this.domain.dmData().dmRecord.businessUnit;
        return firstValueFrom(this.dmProcessService.uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs, businessUnit)).then(res => res);
    }

    showUploadErrorMessage(): void {
        let message = this.getVariMessage("ERROR_UPLOADING_FILES");
        this.showWarningMessage(message);
    }

    unlockDocument(cleanup: boolean = false): void {
        const dmRecord = this.domain.dmData().dmRecord;
        if (dmRecord && dmRecord.dmsn) {
            let params: DmRecordGetRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "dmsn":         dmRecord.dmsn
            };
            $log.info('params: ' + params);
            this.dmProcessService.unlockDocument(params, cleanup).subscribe(() => {});
            this.updateLockStatus(0, false);
        }
    }

    getSortableOptionsProperties(view: TipQaUiElement[], updateTypeFunc: Function): TipUiSortableOptions {
        return {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    view.forEach((element) => {
                        if (element.validationType == 'D') {
                            element.validationType = 'O';
                            updateTypeFunc();
                        }
                        return element.id;
                    });
                    this.receiving = false;
                }
            },
            "stop": () => {
                updateTypeFunc();
            }
        };
    }

    subscribeRecordLockUpdate(record: DmDocument): void {
        if (this.notificationService) {
            if (record && record.dmsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("DM" + record.dmsn + this.userData.businessUnit, this);
            }
            this.manageSubscription("DM" + record.dmsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
        }
    }

    handleValidationErrors(message: string, validationFailed?: boolean, lookUpValidations?: boolean): void  {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                if (message === "PLEASE_ENTER_VALID_PROGRAM_CODE_BEFORE_CONTINUING") {
                    this.focusId = "programCode";
                    if (this.warningClickOk != null) {
                        this.warningClickOk();
                    }
                }
            });
        } else {
            let savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings.set(false);

            let errors = JSON.parse(message);
            let validData = true;
            let str = "";
            let errorMsg = "";
            if(validationFailed){
                errorMsg = this.lang().DM_AUTO_SAVE_VALIDATION_ERROR + ':\n';
            }
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    validData = false;
                    let label = '';
                    if (this.lookUpUIElementById) {
                        label = this.getElementByBindValueForValidationOnly(errors[i].fieldName).displayLabelID;
                    } else {
                        label = this.getDisplayLabel(errors[i].fieldName);
                    }
                    if(validationFailed){
                        errorMsg += this.lang()[label] + '\n';
                    }else{
                        str = this.lang().ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.lang()[label]) + '\n';
                    }

                    this.focusId = errors[i].fieldName;
                    // if (this.focusId == "") {
                    //     this.focusId = errors[i].fieldName;
                    // }
                } else {
                    savedDataWarningMsgs.push(errors[i].fieldName);
                }
            }

            if (!validData) {
                // If there are Errors, user cannot continue.
                savedDataWarningMsgs = [];

                this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    if (this.warningClickOk != null) {
                        this.warningClickOk();
                    }
                });
            } else {
                // If there are Warnings, user must accept them to continue
                if (savedDataWarningMsgs && savedDataWarningMsgs.length) {
                    if (lookUpValidations) {
                        this.showNextWarningMessageForLookUp(savedDataWarningMsgs);
                    } else {
                        this.showNextWarningMessage(savedDataWarningMsgs);
                    }
                }
            }
        }
    }

    showNextWarningMessageForLookUp(savedDataWarningMsgs: string[]): void {
        if (savedDataWarningMsgs.length > 0) {
            let fieldName = savedDataWarningMsgs[0];
            let notFoundFieldLabels: string[] = [];
            savedDataWarningMsgs.forEach(fieldName => {
                let label = '';
                if (this.lookUpUIElementById) {
                    label = this.getElementByBindValueForValidationOnly(fieldName).displayLabelID;
                } else {
                    label = this.getDisplayLabel(fieldName);
                }
                notFoundFieldLabels.push(this.lang()[label]);
            });
            let errorMsg = prepareSingularMessage(notFoundFieldLabels, this.lang());
            this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.YESNO, undefined, undefined, true)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        savedDataWarningMsgs = [];
                        this.showNextWarningMessageForLookUp(savedDataWarningMsgs);
                    } else {
                        this.focusId = fieldName;
                        if (this.warningClickOk != null) {
                            this.warningClickOk();
                        }
                    }
                });
        } else {
            this.userAcceptedAllWarnings.set(true);
            this.saveData();
        }
    }

    showNextWarningMessage(savedDataWarningMsgs: string[]): void {
        if (savedDataWarningMsgs.length) {
            let fieldName = savedDataWarningMsgs.pop();
            let errorMsg = this.lang().YES_NO_VARIABLE;
            let label = '';
            if (this.lookUpUIElementById) {
                label = this.getElementByBindValueForValidationOnly(fieldName).displayLabelID;
            } else {
                label = this.getDisplayLabel(fieldName);
            }
            errorMsg = errorMsg.replace("%1%", this.lang()[label]);
            this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.showNextWarningMessage(savedDataWarningMsgs);
                    } else {
                        this.focusId = fieldName;
                        if (this.warningClickOk != null) {
                            this.warningClickOk();
                        }
                    }
                });
        } else {
            this.userAcceptedAllWarnings.set(true);
            this.saveData();
        }
    }

    getElementByBindValueForValidationOnly(bindValue: string): TipQaUiElement {
        return this.lookUpUIElementById.get(bindValue);
    }

    getDisplayLabel(fieldName: string): string {
        let label = '';
        if (fieldName == "factoryCode") {
            label = 'FACTORY_CODE';
        }
        if (fieldName == "project") {
            label = 'PROJECT';
        }
        if (fieldName == "contract") {
            label = 'CONTRACT';
        }
        if (fieldName == "priorityRating") {
            label = 'PRIORITY_RATING';
        }
        if (fieldName == "dmCategory") {
            label = 'DM_CATEGORY_CODE';
        }
        if (fieldName == "programCode") {
            label = 'PROGRAM_CODE';
        }
        if (fieldName == "owner") {
            label = 'OWNER';
        }
        if (fieldName == "docAuthor") {
            label = 'AUTHOR';
        }
        return label;
    }

    warningClickOk(): void {
        this.doFocus();
    }

    doFocus(): void {
        if (this.focusId) { //set focus for validation.
            setTimeout(() => {
                $('#' + this.focusId).focus();
                this.focusId = "";
            }, 300);
        }
    }

    saveData() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent("DM_SAVE_CHANGES");
        });
    }

    forceLoginIdOpen(loginList: GApprGroupsToLoginRel[]): Promise<string> {
        this.loginIdContainer = 'dmProcessLoginIdContainer';
        if (!this.domain.loginIdGridConfig) {
            this.domain.loginIdGridConfig = this.getLoginIdGridConfig();
        }
        this.domain.loginIdGridData.set(loginList);
        showModal('#forceLoginIdModal');
        return new Promise<string>(resolve => this.domain.loginIdResolveFunc = resolve);
    }

    getLoginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdContainer); //Load default config from Grid Component
        gridConfig.columns = this.getLoginIdGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            if (this.domain.loginIdGridData.length > 0) {
                $log.info('onContentReady', e);
                superOnContentReady(e);
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                    this.setData(e.component.getSelectedRowsData()[0]);
                } else {
                    this.setData(e.component.getSelectedRowsData()[0]);
                }
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick getLoginIdGridConfig', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData(e.data);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData (data: GApprGroupsToLoginRel): void {
        if (data) {
            this.assignToTemp = data.loginid;
        }
    }

    onNotificationArrived(data: RecordLockStatusDTO): void {
        if (data.isLocked && data.lockedBy != this.userData.loginId) {
            this.domain.screenViewOnly.set(true);
            this.screenIsViewOnly.set(true);
            if (this.domain.viewOnlyMethod) {
                this.domain.viewOnlyMethod();
            }
            this.setScreenReadOnly();
            let message = generateRecordLockInfoMessage(this.lang(), data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther = true;
            if (!this.isLockWarningShowing) {
                this.isLockWarningShowing = true;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.isLockWarningShowing = false;
                    this.checkRecordLockStatus(this.domain.dmData().dmRecord.dmsn);
                });
            }
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "DM", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.domain.screenViewOnly.set(true);
                    this.screenIsViewOnly.set(true);
                    if (this.domain.viewOnlyMethod) {
                        this.domain.viewOnlyMethod();
                    }
                    this.setScreenReadOnly();
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    resetEditFlags() {
        this.domain.saveDataDisable.set(true);
    }

    getLoginIdGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang["APPROVAL_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang["LOGIN_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang["FIRST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang["LAST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang["DATE_MODIFIED"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["WHO_MODIFIED"]
            }

        ];
        return columns;
    }

    isDifferentBusinessUnit(): boolean {
        return lodash.get(this.domain.dmData(), 'dmRecord.businessUnit', this.userData.businessUnit) != this.userData.businessUnit;
    }

    getSupplieRestObj(): any {
        let supplier: string = null;
        let siteCode: string = null;
        const dmData = this.domain.dmData();
        if (dmData && dmData.suppliers && dmData.suppliers.length > 0) {
            supplier =  dmData.suppliers[0].supplier;
            siteCode =  dmData.suppliers[0].siteCode;
        }
        return getRestrictSupplierParamInfoObj(supplier, siteCode, true, true, true);
    }

    recordLockCheck(): any {
        return this.checkRecordLockStatus(this.domain.dmData().dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && this.domain.lockedByOther ) {
                    this.domain.setScreenViewOnly(false);
                    if (data.lockedBy != this.userData.loginId) {
                        this.domain.setScreenViewOnly(true);
                        let warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.subscribeRecordLockUpdate(this.domain.dmData().dmRecord);
                }
            }
        });
    }

    showMessageBox(msg: string, modalMode: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), modalMode);
    }

    lockDmRecord(dmsn: number): Promise<RecordLockStatusDTO> {
        if(this.domain.lockedDmsn != dmsn && !this.isRecordLockProcessing) {
            this.isRecordLockProcessing = true;
            return this.lockDm(dmsn).then((result)=>{
                this.isRecordLockProcessing = false;
                return result;
            })
        } else {
            return Promise.resolve(null);
        }
    }

    setScreenReadOnly() {
        this.domain.dispatchEvent('SET_SCREEN_VIEW_ONLY');
    }

    override hasUnsavedChanges(): boolean {
        // If save button is enabled, it means there are unsaved changes
        if (!this.domain.saveDataDisable()) {
            return true;
        }

        // Check if data has been modified by comparing with copy
        const dmData = this.domain.dmData();
        const copyDmData = this.domain.copyDmData();
        if (dmData && copyDmData) {
            const hasDataChanges = !lodash.isEqual(dmData, copyDmData);
            if (hasDataChanges) {
                return true;
            }
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        const dmData = this.domain.dmData();
        if (dmData?.dmRecord?.dmsn && this.domain.lockedDmsn !== 0) {
            this.unlockDocument(true);
        }
    }
}

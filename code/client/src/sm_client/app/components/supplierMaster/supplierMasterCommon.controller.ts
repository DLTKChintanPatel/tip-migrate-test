import * as lodash from 'lodash';
import { signal } from '@angular/core';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import { SupplierMasterService } from "./supplierMaster.svc";
import { SupplierListResultDTOExt, SupplierMasterDomainNew } from "./supplierMasterNew.domain";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { CustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/customElementDataDTO.model";
import { isNullOrEmpty, isNullOrEmptyZeroAsNotNull } from "src/sm_client/app/utils/objectUtils";
import { SrCategoryDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryDTO.model";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { firstValueFrom } from "../../utils/observableUtils";
import { SrCategoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryRequestDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { CustomElementDTO } from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import { SrCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCustomDataGetRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SrCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCustomDataSaveRequestDTO.model";
import { hideModal } from "../../utils/htmlComponentUtils";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { SrSetup } from "src/sm_client/app/common/dataservice/domain/srSetup.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { SrCategoryListResponseDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryListResponseDTO.model";
import { SrCustomData } from "src/sm_client/app/common/dataservice/domain/srCustomData.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { ElementSpecificDataDTO } from "src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { SupplierListResultDTO } from "src/sm_client/app/common/dataservice/dto/supplierListResultDTO.model";
import { prepareSingularMessage } from "../../utils/tipUtils";
import { Router } from '@angular/router';

export interface SrCategoryList extends SrCategoryDTO {
    'displayName'?: string;
}

export class SupplierMasterCommonController extends BaseComponentController {
    refreshDataSource = signal<number>(0);
    messageDialogBoxService: MessageDialogBoxService;
    currentSupplier: SupplierListResultDTOExt;
    activateBySiteCode = signal<boolean>(false);
    currentSiteCode: string;
    customElementData: any;
    focusId: string;
    srCategoryList: SrCategoryList[];
    adminDrawerView = signal<TipQaUiElement[]>([]);
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    isFromSupplierCategoryUIConfig = signal<boolean>(false);
    angularDataService: AngularDataService;
    zoomMemoForm: TipZoomMemoFormComponent;
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();

    constructor(public name: string, public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public notificationService: NotificationService, public supplierMasterService: SupplierMasterService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.tipSharedService = tipSharedService;
        this.buildAccessMap();
        this.angularDataService = tipSharedService.angularDataService;
        this.domain.userHasEditAccess = lodash.get(this, 'userData.menuAccessMap.CMfrmCmProcess1130.accessType') == 'E';
    }

    buildAccessMap(): void {
        this.domain.accessMap = {};
        this.domain.accessMap.tsGeneralInfo7 = this.checkUserPermission("tsGeneralInfo7");
        this.domain.accessMap.tsAddress7 = this.checkUserPermission("tsAddress7");
        this.domain.accessMap.tsRatingHistory7 = this.checkUserPermission("tsRatingHistory7");
        this.domain.accessMap.tsSurveyResults7 = this.checkUserPermission("tsSurveyResults7");
        this.domain.accessMap.tsSupplierRecovery7 = this.checkUserPermission("tsSupplierRecovery7");
        this.domain.accessMap.tsProcessCapability7 = this.checkUserPermission("tsProcessCapability7");
        this.domain.accessMap.tsCurrentRatings7 = this.checkUserPermission("tsCurrentRatings7");
        this.domain.accessMap.tsStatusUpdates7 = this.checkUserPermission("tsStatusUpdates7");
        this.domain.accessMap.tsReportSetup7 = this.checkUserPermission("tsReportSetup7");
        this.domain.accessMap.tsPartStatus7 = this.checkUserPermission("tsPartStatus7");
        this.domain.accessMap.tsCommCodeStatus7 = this.checkUserPermission("tsCommCodeStatus7");
        this.domain.accessMap.tsPnCertifications7 = this.checkUserPermission("tsPnCertifications7");
        this.domain.accessMap.tsAssocDox7 = this.checkUserPermission("tsAssocDox7");
        this.domain.accessMap.tsSubtierlist7 = this.checkUserPermission("tsSubtierlist7");
        this.domain.accessMap.tsQualitativeAnalysis7 = this.checkUserPermission("tsQualitativeAnalysis7");
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.domain.accessMap.qic = "V";
        } else {
            this.domain.accessMap.qic = "E";
        }

    }

    goDone(): void {
        let sn = this.domain.fromSn;
        let to = this.domain.doneReturn;
        this.clearDone();
        this.navigate([to], { "sn": sn });
    }

    clearDone(): void {
        this.domain.fromSn = null;
        this.domain.doneReturn = null;
    }

    getSrSetupRecord(categoryInfo: any): Promise<SrSetup> {
        let request: SrCategoryRequestDTO = {
            "supplierCategory": categoryInfo.srCategory,
            "businessUnit":     categoryInfo.businessUnit
        };
        return firstValueFrom(this.supplierMasterService.getSrSetup(request)).then(data => data.supplierCategory);
    }

    setupDomainValues(newSup: any): void {
        this.domain.setSmRecord(newSup);
        this.domain.setCurrentSupplier(newSup);
        this.domain.setSupplierSelected(true);
        this.domain.setCurrentSiteCode(newSup.siteCode ? newSup.siteCode : (this.userData.businessUnitObj.activateSupplierBySiteCode !== 'T' ? this.userData.businessUnitObj.defaultSiteCode : ""));
        this.domain.setCurrentSupplierNumber(newSup.supplier);
        this.domain.setSupplierBusinessUnit(newSup.businessUnit);
        this.domain.setSupplierReadOnly((newSup.businessUnit == this.userData.businessUnit && newSup.rStatus == 'A') ? false : true);
    }

    //Set the header information using jQuery.
    setHeaderInfo(smRecord: SupplierListResultDTO): void {
        $("#headerMrpStatus").text(smRecord?.mrp_Status ?? "");
        $("#headerSuppStatus").text(smRecord?.supplierStatus ?? "");
        $("#headerBusinessUnit").text(smRecord?.businessUnit ?? "");
        $("#headerLastReceipt").text(smRecord?.lastReceipt ?? "");
    }

    navigateToFirstAvailable(params: SupplierListResultDTO): void {
        if (this.domain.accessMap.tsGeneralInfo7) {
            this.navigate(['/app/suppliermaster/smgeneral'], params);
        } else if (this.domain.accessMap.tsAddress7 ) {
            this.navigate(['/app/suppliermaster/smaddress'], params);
        } else if (this.domain.accessMap.tsRatingHistory7 ) {
            this.navigate(['/app/suppliermaster/smratinghistory'], params);
        } else if (this.domain.accessMap.tsSurveyResults7 ) {
            this.navigate(['/app/suppliermaster/smsurveyresults'], params);
        } else {
            this.navigate(['/app/suppliermaster/smqualitativeanalysis'], params);
        }
        // if a perm is added for qualitative analysis, this will have to be built out for the following
        // tabs as well
    }

    checkUserPermission(module: string): string {
        let permName = "SR" + module;
        if (!this.userData.menuAccessMap[permName]) {
            return "";
        } else if (this.userData.menuAccessMap[permName].accessType == "N") {
            return "";
        } else if (this.userData.menuAccessMap[permName].accessType == "V") {
            return "V";
        } else {
            return "E";
        }
    }

    saveChanges(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent('SR_RECORD_SAVE');
        });
    }

    cancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dataEdited = false;
            this.domain.isCreating = false;
            this.domain.setSrSetup(this.domain.getOriginalSrSetup());
            if (this.domain.supplierSelected) {
                this.domain.dispatchEvent('SR_RECORD_CANCEL');
            } else {
                this.navigate(['/app/suppliermaster/supplierquery']);
            }
        });
    }

    /**Load custom element in screen */
    loadCustomElements(): Promise<void> {
        let moduleFk = lodash.get(this.domain, 'srSetup.srSetupPk');
        let moduleRev = lodash.get(this.domain, 'srSetup.srCategoryRev');
        let moduleSn = 0;
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     moduleFk,
            "moduleRev":    moduleRev,
            "moduleSn":     moduleSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "SR",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.supplierMasterService.getAllCustomElements(params)).then(data => {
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
                            this.adminDrawerView.update(arr => [...arr, data.elements[i]]);
                        }
                    }
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    isSegmentLabelEditAllowed(): boolean {
        return this.isFromSupplierCategoryUIConfig();
    }

    resetSegmentLabelEditEnabled(): void {
        this.lookUpUIElementById.forEach((element) => {
            element.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        });
    }

        /**Call this function for each custom element */
    prepareElementToDisplay(customElement: CustomElementDTO, isReadOnly: boolean): TipQaUiElement {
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
                elementToView.typeCodeChangeEvent();
            };
        }
        if (this.isFromSupplierCategoryUIConfig()) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                switch (this.name) {
                    case "smGeneral":
                        this.updateSMGeneral();
                        break;
                    case "smAddress":
                        this.updateSMAddress();
                        break;
                    case "smReportSetup":
                        this.updateSMReportSetup();
                        break;
                    case "smSurveyResults":
                        this.updateSMSurveyResults();
                        break;
                    case "smCurrentRating":
                        this.updateSMCurrentRating();
                        break;
                    default:
                        break;
                }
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
        elementToView.ngChangeEvent = this.dataModified.bind(this);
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

        return elementToView;
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    textAttachmentSegmentModified(attachmentGrp: number, element: TipQaUiElement) {
        element.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    dataModified(): void {
        this.domain.dataEdited = true;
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

    /**Get custom element data from DB */
    loadCustomElementsData(smRecord: any, isVendorLevelSegment: boolean): Promise<void> {
        let elementIdList: number[] = [];
        if (this.lookUpUIElementById) {
            for (let value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId as number);
                }
            }
        }

        if (!isNullOrEmpty(smRecord) && !isNullOrEmpty(smRecord.supplier) && elementIdList.length > 0) {
            let params: SrCustomDataGetRequestDTO = {
                "elementIdList": elementIdList,
                "vnumber":       isVendorLevelSegment ? smRecord.supplier : smRecord.supplier + '|' + (smRecord.siteCode ? smRecord.siteCode : ""),
                "screenName":    this.name,
                "businessUnit":  smRecord.businessUnit
            };
            return firstValueFrom(this.supplierMasterService.getSavedCustomElementDataForSr(params)).then(result => result).then(data => {
                let message = data.message;
                if (message) {
                    let warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
            });
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb: SrCustomData[]): void {
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let value of this.lookUpUIElementById.values()) {
                    if (dataFromDb[i].elementId == value.elementId) {
                        switch (value.elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        value.memoTextOriginal = lodash.cloneDeep(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[ dataFromDb[i].elementId ] = frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
    }

    getMemoTextByMtsn(mtsn: number): Promise<MemoResponseDTO> {
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'SR',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.supplierMasterService.getMemoText(params)).then(data => {
            if (data) {
                return data;
            }
        });
    }

     /**Save custom element data in DB*/
     saveCustomElementsData(smRecord: any, isVendorLevelSegment?: boolean): Promise<[]> {
        let dataToSave: CustomElementDataDTO[] = this.createCustomElementDataDto();
        if (smRecord) {
            let params: SrCustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "vnumber":            isVendorLevelSegment ? smRecord.supplier : smRecord.supplier + '|' + smRecord.siteCode,
                "screenName":         this.name
            };
            firstValueFrom(this.supplierMasterService.saveCustomElementDataForSr(params)).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                }
                return [];
            });
        }
        return Promise.resolve([]);
    }

    updateRecordsToElementsRelation(): void {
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
        let moduleFk = lodash.get(this.domain, 'srSetup.srSetupPk');
        let moduleRev = lodash.get(this.domain, 'srSetup.srCategoryRev');
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          moduleFk,
                "moduleRev":         moduleRev,
                "moduleName":        "SR",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.supplierMasterService.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.lang()[message] ? this.lang()[message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    getAttachmentSettings(isReadOnly: boolean) {
        let attachmentSetting = {
            "isViewOnly":          this.customElementDataReadOnly(isReadOnly),
            "moduleType":          "SR",
            "canInsertAttachment": this.customElementDataReadOnly(isReadOnly),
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

    customElementDataReadOnly(isReadOnly: boolean): boolean {
        let accessMap = '';
        switch (this.name) {
            case 'smGeneral':
                accessMap = this.domain.accessMap.tsGeneralInfo7;
                break;
            case 'smAddress':
                accessMap = this.domain.accessMap.tsAddress7;
                break;
            case 'smReportSetup':
                accessMap = this.domain.accessMap.tsReportSetup7;
                break;
            case 'smSurveyResults':
                accessMap = this.domain.accessMap.tsSurveyResults7;
                break;
            case 'smCurrentRating':
                accessMap = this.domain.accessMap.tsCurrentRatings7;
                break;
        }
        return (accessMap != 'E' || isReadOnly);
    }

    showWarningMessage(msgKey: string) {
        return this.showMessageBox(msgKey, MESSAGE_DIALOG_BOX.OK);
    }
    
    /**Called when user click on Add Data segment from Sr Category setup */

    addDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => {
                let findFormParams = {
                    "appliesTo": "SR"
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
                    this.messageDialogBoxService.show(this.lang().DUPLICATE_DATA_SEGMENT_IN_TAB, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElement = lodash.cloneDeep(selectedElements[i]);
                    let newElementToAdd = this.prepareElementToDisplay(newElement, true);
                    this.adminDrawerView.update(arr => [...arr, newElementToAdd]);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;

                    switch (this.name) {
                        case "smGeneral":
                            this.updateSMGeneral();
                            break;
                        case "smAddress":
                            this.updateSMAddress();
                            break;
                        case "smReportSetup":
                            this.updateSMReportSetup();
                            break;
                        case "smSurveyResults":
                            this.updateSMSurveyResults();
                            break;
                        case "smCurrentRating":
                            this.updateSMCurrentRating();
                            break;
                        default:
                            break;
                    }
                }
                
            }
        }
    }

    updateSMGeneral() {
        // Place Holder for General tab.
    }

    updateSMAddress() {
        // Place Holder for Address Tab.
    }

    updateSMReportSetup() {
        // Place Holder for Report Setup Tab.
    }

    updateSMSurveyResults() {
        // Place Holder for Survey Results Tab.
    }

    updateSMCurrentRating() {
        // Place Holder for Current Rating Tab.
    }

    handleValidationErrors(message: string, ignoreUiElements?: boolean): Record<string, string> {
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

    getPreventOrWarningMessages(invalidFields: string[], notFoundFields: string[]): Record<string, string> {
        let errorAndWarningMessageObj = {};
        if (invalidFields && invalidFields.length > 0) {
            errorAndWarningMessageObj["errorMessage"] = this.prepareErrorMessage(invalidFields);
        } else if (notFoundFields && notFoundFields.length > 0) {
            errorAndWarningMessageObj["warningMessage"] = this.prepareWarningMessage(notFoundFields);
        }
        return errorAndWarningMessageObj;
    }

    prepareErrorMessage(invalidFields: string[]): string {
        let errorMessage = '';
        this.focusId = invalidFields[0];
        invalidFields.forEach(key => {
            let str = this.getVariMessage("ENTER_VALID_VARIABLE");
            errorMessage += str.replace("%1%", this.getVariMessage(this.getDisplayLabel(key))) + '\n';
        });
        return errorMessage;
    }

    prepareWarningMessage(notFoundFields: string[]): string {
        let warningMessage = '';
        let notFoundFieldLabels: string[] = [];
        this.focusId = notFoundFields[0];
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

    getAllValidationRequiredFieldWithDisplayLabel(): Record<string, string> {
        return {
            'supplierType':     'SM_SUPPLIER_TYPE',
            'parentSupplierID': 'SM_PARENT_SUPPLIER_ID',
            'surveyBy':         'SURVEY_BY'
        };
    }

    async isUserAcceptedWarning(errorMessage: string, warningMessage: string): Promise<boolean> {
        if (!isNullOrEmpty(errorMessage)) {
            this.showErrorMessageForInvalidFields(errorMessage);
            return Promise.resolve(false);
        } else if (!isNullOrEmpty(warningMessage)) {
            const res = await this.showMessageBox(warningMessage, MESSAGE_DIALOG_BOX.YESNO, true);
            if (res == MESSAGE_DIALOG_BOX.NO) {
                setTimeout(() => {
                    this.doFocus();
                }, 0);
            }
            return res == MESSAGE_DIALOG_BOX.YES;
        }
    }

    showErrorMessageForInvalidFields(errorMessage: string): void {
        this.showMessageBox(errorMessage, MESSAGE_DIALOG_BOX.OK)
            .then(() => this.doFocus());
    }

    showMessageBox(message: string, option: string, preserveSpaces?: boolean): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option, undefined, undefined, preserveSpaces);
    }

    doFocus(focusId?: string): void {
        super.doFocus(focusId ? focusId : this.focusId);
    }

    getSRCategoryList(): Promise<SrCategoryListResponseDTO> {
        let userData = this.angularDataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        return firstValueFrom(this.supplierMasterService.getSupplierList(request)).then(result => result);
    }

    populateSrCategoryListForCreatingSmRecord(): Promise<void> {
        return this.getSRCategoryList().then(data => {
            this.srCategoryList = data.srCategoryList;
            this.srCategoryList.forEach(item => {
                item.displayName = item.srCategory + (item.srCategoryDesc ? ' - ' + item.srCategoryDesc : '');
            });
            this.srCategoryList = lodash.sortBy(this.srCategoryList, [ 'srCategory' ]);
        });
    }

    navToAddressTab(warningMess?: string): void {
        hideModal("#" + warningMess);
        this.navigate(['/app/suppliermaster/smaddress']);
    }

    openZoomMemoForm(event?: Event, element?: TipQaUiElement): void {
        this.zoomMemoForm.openZoomMemoForm(element);
    }

    updateCustomElementValidations(): void {
        if (this.lookUpUIElementById) {
            for (var value of this.lookUpUIElementById.values()) {
                if (value.isCustomElement) {
                    if (value.isRequired != value.forceRequired) {
                        value.isRequired = value.forceRequired;
                        this.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    isElementValid(element: TipQaUiElement, smRecord: any): boolean {
        if (element.isRequired && 
            ((element.isCustomElement && isNullOrEmptyZeroAsNotNull(this.customElementData[element.bindValue])) ||
            (element.isCustomElement && element.elementType == 'checkbox' && this.customElementData[element.bindValue] == 'F') ||
            (!element.isCustomElement && isNullOrEmptyZeroAsNotNull(smRecord[element.id])) ||
            (!element.isCustomElement && element.elementType == 'checkbox' && smRecord[element.id] == 'F'))) {
            
            return false;
        }

        return true;
    }

}
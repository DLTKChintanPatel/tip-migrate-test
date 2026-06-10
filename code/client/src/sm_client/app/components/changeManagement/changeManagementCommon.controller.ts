import lodash from "lodash";
import { NavigationService } from '../../services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import $log from 'hlog'
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { CustomElementDTO } from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { ElementSpecificDataDTO } from "src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { showModal } from "../../utils/htmlComponentUtils";
import { firstValueFrom } from "../../utils/observableUtils";
import { generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import BaseComponentController, { AttachmentModuleName, CleanUpEvents, StateTransitionInfo } from "../baseComponent.controller";
import { TipZoomMemoFormComponent } from "../common/tipZoomMemoForm/tipZoomMemoForm.component";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import { TipQaUiElement, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { ChangeManagementService } from "./changeManagement.svc";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { ChangeManagementResponseDTO } from "src/sm_client/app/common/dataservice/dto/changeManagementResponseDTO.model";
import { ChangeManagementRequestDTO } from "src/sm_client/app/common/dataservice/dto/changeManagementRequestDTO.model";
import { GenericCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/genericCustomDataGetRequestDTO.model";
import { CustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/customDataSaveRequestDTO.model";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { listNullOrEmpty } from "../../utils/listUtils";
import { CmRecord } from "src/sm_client/app/common/dataservice/domain/cmRecord.model";
import { ChangeManagementDomain, CmDomainEvents, ExtendedCmRecord } from "./changeManagement.domain";
import { CustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/customElementDataDTO.model";
import { CmType } from "src/sm_client/app/common/dataservice/domain/cmType.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { CmListResultDTO } from "src/sm_client/app/common/dataservice/dto/cmListResultDTO.model";
import { INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, MODULE_NAME } from "src/sm_client/app/components/common/enums-angular";
import { map } from "rxjs/operators";
import { prepareSingularMessage } from "../../utils/tipUtils";

type CmValidationError = {
    [key: string]: string
}
export class ChangemanagementCommonController extends BaseComponentController {
    angularDataService: AngularDataService;
    navigationService: NavigationService;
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
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    cmsn: number;
    dmWhereUsedDataChanged: boolean;
    recordLockIsProcessing: boolean;

    constructor(public name: string, public domain: ChangeManagementDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public changeManagementService: ChangeManagementService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.angularDataService = tipSharedService.angularDataService;
        // Removed UI-Router reference - replaced with NavigationService
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.tipSharedService = tipSharedService;
        this.domain.userHasEditAccess = lodash.get(this, 'userData.menuAccessMap.CMfrmCmProcess1130.accessType') == 'E';
    }

    onInit(): void {
        super.onInit();
        this.activate();
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("cmsn")) {
            let cmsn = url.searchParams.get("cmsn");
            if (cmsn) {
                this.cmsn = Number.parseInt(cmsn);
            }
        } else {
            this.cmsn = this.navigationService.getCurrentParams().cmsn;
        }
        this.recordLockIsProcessing = false;
        if(this.name !== 'cmApprovals' && this.name !== 'cmTaskPlan') {
            this.subscribeForRecordLockNotification();
        }
    }

    isComingFromDifferentScreen(): boolean {
        return !this.tipSharedService.stateInfoService.getPreviousState().includes('/app/changemanagement');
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
        if (objectIsEmpty(stateParams) && this.tipSharedService.stateInfoService.getCurrentState().includes('/app/changemanagement/cmidentification')) {
            if (alternateBroadcastMessage) {
                this.domain.dispatchEvent( alternateBroadcastMessage );
            }
        } else {
            this.navigate(['/app/changemanagement/cmidentification'], stateParams);
        }
    }

    navigateToProcessing(): void {
        this.navigate(['/app/changemanagement/cmprocessing']);
    }

    navigateToApproval(): void {
        this.navigate(['/app/changemanagement/cmapprovals']);
    }

    navigateToClosure(): void {
        this.navigate(['/app/changemanagement/cmclosure']);
    }

    showCmTypeModal(): void {
        showModal('#cmTypeSelectId');
    }

    setDomainFlagsForCmCreation(): void {
        this.domain.setIsCmCreating(true);
        this.domain.setIsCmUpdating(false);
    }

    setOriginalCurrentCmRecord(): void {
        let currentSelectedRow = lodash.cloneDeep(this.domain.selectedCmListRow);
        this.domain.setOriginalCurrentSelectedRow(currentSelectedRow);
    }

    navigateCmRecord(indexMove: number): void {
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

    selectCmGridRow ( index: number ): void {
        if ( index > -1 ) {
            if ( this.domain.getCmRecord() && this.domain.getCmRecord().cmsn > 0 ) {
                this.unlockCm( this.domain.getCmRecord().cmsn, false );
            }

            this.domain.currentCmRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentCmRecordIndex] );
        }
    }

    cleanUpForPreviousRecord(): void {
        if (this.isCurrentRecordLockedByCurrentSession()) {
            this.unlockCm(this.getRecordLockedInCurrentSession(), true);
        }
        this.unsubscribeCmRecord();
    }

    setCurrentRecord(record: CmListResultDTO) {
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
        return this.showMessageBox(msgKey, MESSAGE_DIALOG_BOX.OK);
    }

    showMessageBox(message, option, preserveSpaces?: boolean) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option, undefined, undefined, preserveSpaces);
    }

    getCmAuxiliaryData (force: boolean) {
        if (force || objectIsEmpty(this.domain.cmPwadmin)) {
            let params : BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.changeManagementService.getCmAuxiliaryData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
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

    subscriptionEnabled (): boolean {
        return this.domain.getCmRecord() && this.domain.getCmRecord().cmsn && this.domain.cmPwadmin && (this.domain.cmPwadmin.allowSubscribeOwnLogin === 'T' || this.domain.cmPwadmin.allowSubscribeAllLogin === 'T');
    }

    getCmRecordToRead(): ExtendedCmRecord {
        let cmRecord: ExtendedCmRecord = lodash.cloneDeep(this.domain.getCmRecord());
        if(this.objectIsNullOrEmpty(cmRecord)) {
            cmRecord = {};
        }
        return cmRecord;
    }

    doFocus(): void {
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
    formatDatesToString (cmRecord: ExtendedCmRecord) {
        if (cmRecord) {
            let allDateFields = this.getAllDateFieldsOfCmRecord();
            allDateFields.forEach(dateField => {
                cmRecord[dateField] = cmRecord[dateField] ? dateToFrmtDateDetailedWithoutAmPm(cmRecord[dateField]) : null;
            });
        }
    }

    /** formate Date fields for UI */
    formatStringToDate (cmRecord: ExtendedCmRecord) {
        if (cmRecord) {
            let allDateFields = this.getAllDateFieldsOfCmRecord();
            allDateFields.forEach(dateField => {
                cmRecord[dateField] = cmRecord[dateField] ? frmtDateToDate(cmRecord[dateField]) : null;
            });
        }
    }

    resetCmRecordTextAttachmentEditFlags(cmRecord: ExtendedCmRecord) {
        let textAttachmentEditFlags = [ "isApprovalTextRevised", "isClosureTextRevised", "isProcessingTextRevised", "isChangeDescTextRevised", "isReasonChangeTextRevised",
            "isApprovalAttachmentRevised", "isClosureAttachmentRevised", "isProcessingAttachRevised", "isChangeDescAttachRevised", "isReasonChangeAttachRevised" ];
        textAttachmentEditFlags.forEach(flagName => cmRecord[flagName] = 'F');
    }

    dataModified(lockRecord: boolean = true) {
        this.domain.setIsCmUpdating(true);
        if (lockRecord && !this.domain.isCmCreating) {
            this.lockCmRecord(this.domain.getCmRecord().cmsn);
        }
    }

    isWebAdminAndFromUiConfig(): boolean {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    /**Called when user click on Add Data segment from CM Type setup*/
    addDataSegment(findFormComponent: DataSegmentFindFormComponent, fromEng?: boolean): void {
        let findFormParams = {
            "appliesTo": "CM",
            "fromEngr": fromEng
        };
        findFormComponent.showFindForm(findFormParams);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRows: DataSegmentFindFormEvent): void {
        let selectedElements = !listNullOrEmpty(selectedRows) ? selectedRows : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.showWarningMessage("DUPLICATE_DATA_SEGMENT_IN_TAB");
                } else {
                    let newElementToAdd = lodash.cloneDeep(selectedElements[i]) as any;
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.updateCmType();
                }
            }
        }
    }

    updateCmType() {
        // this is a placeholder method, the child class should implement this method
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
                this.updateCmType();
            };
        }
        if (this.isFromUIConfig) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateCmType();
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
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.tipUiDataModified();
    }

    tipUiDataModified(): void {
        // separate method because dataModified expect a boolean as first param and current tipui will always send an event in that place
        this.dataModified();
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    getAttachmentSettings(isReadOnly: boolean) {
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
        let elementIdList: number[] = [];
        if (this.lookUpUIElementById) {
            for (let value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId as number);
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
    assignCustomDataToElement ( dataFromDb, isFlowing?: boolean, isfromOtherModule?: boolean) {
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
                                    if(!isFlowing) {
                                        this.getMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                            this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                            value.memoTextOriginal = "";
                                        });
                                    } else {
                                        this.getItemMasterMemoTextByMtsn( dataFromDb[i].textMtsn ).then( data => {
                                            this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                            value.memoTextOriginal = "";
                                        });
                                    }
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    if (isfromOtherModule) {
                                        this.copyAttachmentFromSourceModuleToDestModule("G" as AttachmentModuleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                            "CM", this.userData.businessUnit).then(data => {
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

    getMemoTextByMtsn( mtsn: number ) {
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

    getItemMasterMemoTextByMtsn( mtsn: number ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'G',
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
                spec.segmentLabel = this.lookUpUIElementById.get(element).segmentLabel;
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

    insertRecordIntoGrid(listRow: CmListResultDTO): void {
        let originalGridList = this.getOriginalGridRecords();
        let gridListResult = this.getCurrentGridRecords();

        gridListResult.push(listRow);
        originalGridList.push(listRow);
        this.domain.currentCmRecordIndex = gridListResult.length - 1;
        this.domain.setSelectedListRow(listRow);
    }

    updateSelectedListRow(cmListRow : CmListResultDTO | CmRecord | ExtendedCmRecord) {
        let selectedListRow = this.domain.getSelectedListRow();
        if (objectIsEmpty(selectedListRow)) {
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

    setCmDataInScreen(cmData): void {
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

    makeScreenViewOnly(): void {
        this.resetEditFlags();
        this.domain.setIsCmRecordViewOnly(true);
        this.domain.dispatchEvent("MAKE_SCREEN_VIEW_ONLY");
    }

    saveDataCompleted(cmData, cmListRow, insertNewRecord, unlock = true): void {
        this.resetEditFlags();
        if (!objectIsEmpty(cmData)) {
            this.setCmDataInScreen(cmData);
        }
        if (!objectIsEmpty(cmListRow)) {
            if (insertNewRecord) {
                this.insertRecordIntoGrid(cmListRow);
            }
            this.updateSelectedListRow(cmListRow);
        }
        if (unlock) {
            this.unlockCm(this.domain.getCmRecord().cmsn, true);
        }
    }

    resetEditFlags(): void {
        this.domain.setIsCmCreating(false);
        this.domain.setIsCmUpdating(false);
        this.dmWhereUsedDataChanged = false;
    }

    getCurrentGridRecords(): CmListResultDTO[] {
        if (!this.domain.currentGridResults) {
            this.domain.currentGridResults = [];
        }
        return this.domain.currentGridResults;
    }

    getOriginalGridRecords(): CmListResultDTO[] {
        if (!this.domain.originalCmGridData) {
            this.domain.originalCmGridData = [];
        }
        return this.domain.originalCmGridData;
    }

    setCurrentGridRecords(recordList: CmListResultDTO[]): void {
        this.domain.currentGridResults = recordList;
    }

    getListQueryConditions() {
        return lodash.get(this, "domain.query.conditions", null);
    }

    // // #Record Lock

    shouldCheckRecordLockInThisScreen(): boolean {
        return this.name != 'changemanagement' && this.getCurrentRecordSn() > 0;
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
                        this.subscribeCmRecord();
                    }
                });
        } else {
            this.domain.doNotCheckRecordLockStatus = false;
        }
    }

    checkRecordLockStatus(lockSn, showInfoMessageIfLockedByOther): Promise<RecordLockStatusDTO> {
        let previouslock = lodash.cloneDeep(this.domain.currentRecordLockedByOther);
        if (this.domain.doNotCheckRecordLockStatus) {
            this.domain.doNotCheckRecordLockStatus = false;
            return Promise.resolve(null);
        }
        this.resetRecordLockInformation();
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "CM"
        };
        return firstValueFrom(this.changeManagementService.recordLockStatus(params)).then( data => {
            if (data) {
                this.handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther, previouslock);
                return data;
            }
            return null;
            });
    }

    handleRecordLockStatusResponse(data, lockSn, showInfoMessageIfLockedByOther, previouslock?) {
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

    handleRecordLockedByLoggedInUser(lockSn, lockedInOtherSession, recordLockStatus) {
        if (lockedInOtherSession === 'T') {
            return this.showMessageBox("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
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

    onNotificationArrived(data): void {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setRecordLockedByOther(data);
            this.showWarningMessage(this.getRecordLockStatusMessage());
        } else {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "CM", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setRecordLockedByOther(data);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };
        return firstValueFrom(this.changeManagementService.updateRecordLockWithNewSession(params))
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

    lockCmRecord(cmsn): Promise<RecordLockStatusDTO> {
        if (this.domain.lockedSnInCurrentSession != this.domain.getCmRecord().cmsn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            return this.lockCm(cmsn).then((result)=>{
                this.recordLockIsProcessing = false;
                return result;
            });
        } else {
            return Promise.resolve(null);
        }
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
            this.angularDataService.unLockRecord( params, cleanup ).subscribe(() => {});
            this.resetRecordLockInformation();
        }
    }

    getRecordLockedInCurrentSession() {
        return this.domain.lockedSnInCurrentSession;
    }

    isCurrentRecordLockedByOther() {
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

    setRecordLockedByOther(recordLockStatus: RecordLockStatusDTO): void {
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

    setRecordLockedInCurrentSession(sn: number, recordLockStatus: RecordLockStatusDTO): void {
        this.domain.lockedSnInCurrentSession = sn;
        this.domain.currentRecordLockedByOther = false;
        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), recordLockStatus);
    }

    getSubscriptionTokenForCurrentCmRecord(cmsn?: number): string {
        if (!cmsn) {
            cmsn = this.getCurrentRecordSn();
        }
        return "CM" + cmsn + this.userData.businessUnit;
    }

    getCurrentRecordSn(): number {
        return lodash.get(this, "domain.selectedCmListRow.cmsn", 0);
    }

    isScreenReadOnly(): boolean {
        return !this.doesUserHasEditMenuAccessOnScreen() || objectIsEmpty(this.domain.cmData) || this.domain.isCmRecordViewOnly();
    }

    unsubscribeCmRecord(): void {
        if (this.notificationService) {
            this.domain.subscribedRecords.forEach(record => {
                this.notificationService.unsubscribe(this.getSubscriptionTokenForCurrentCmRecord(record.cmsn), record.scope);
            });
            this.domain.subscribedRecords = [];
        }
    }

    subscribeCmRecord(): void {
        if (this.notificationService) {
            this.unsubscribeCmRecord(); // to make sure only one subscription at a time
            this.notificationService.subscribe(this.getSubscriptionTokenForCurrentCmRecord(), this);
            this.domain.subscribedRecords.push({
                cmsn: this.getCurrentRecordSn(),
                scope: this
            });
        }
    }

    isGoingToIdentificationToCreate(goingToState: string): boolean {
        return goingToState.includes( "/app/changemanagement/cmidentification") && this.domain.isCmCreating;
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo ?: StateTransitionInfo ): boolean {
        $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                const goingToState = transitionInfo.goingToState;
                const leavingState = transitionInfo.leavingState;
                if (transitionInfo) {
                    let processRecordEdited = !this.isFromUIConfig && (this.isEditingRecord() || this.domain.processingGridDataEdited)
                        && !this.isGoingToIdentificationToCreate(goingToState);
                    if (processRecordEdited) {
                        this.goingToStateWithoutSaving = goingToState;
                        doLogout = false;
                        if (leavingState != goingToState) {
                            this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                        }
                        return false;
                    }
                }
                super.cleanup(eventType, transitionInfo);
                // TODO: Fix hlog usage - $log.info( "goingtostate=", goingToState );
                if ( ( this.name == 'cmTaskPlan' || !goingToState.includes( "/app/changemanagement" ) || goingToState.includes( "/app/changemanagement/list" ) )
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

    getReassignInfoForProcess(): any {
        let cmRecord : CmRecord|ExtendedCmRecord = this.domain.getCmRecord();
        let cmType: CmType = lodash.cloneDeep(this.domain.cmData.cmType);
        let reassignInfo : any = {
            "reassignCmRecord": true
        };
        switch (cmRecord.cmStatus) {
            case "NEW":
                //Target status WP
                if (!isNullOrEmpty(cmType.loginApprWpAssignee)) {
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
                if (!isNullOrEmpty(cmType.loginApprWclAssignee)) {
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

    isElementValid(element: TipQaUiElement) {
        let isValid = true;
        if (element.isCustomElement && element.isRequired && isNullOrEmpty(this.customElementData[element.bindValue])) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.focusId = "" + element.id;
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
        let notFoundFields: string[] = [];
        let invalidFields: string[] = [];
        let errors: CmValidationError = JSON.parse(message);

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
        let notFoundFieldLabels: string[] = [];
        this.focusId = notFoundFields[0];
        let cmPoIndex = notFoundFields.indexOf('cmPo');
        if (cmPoIndex > -1) {
            notFoundFields.splice(cmPoIndex, 1);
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

    isUserAcceptedWarning(errorMessage: string, warningMessage: string) {
        if (!isNullOrEmpty(errorMessage)) {
            this.showErrorMessageForInvalidFields(errorMessage);
            return Promise.resolve(false);
        } else if (!isNullOrEmpty(warningMessage)) {
            return this.showMessageBox(warningMessage, MESSAGE_DIALOG_BOX.YESNO, true).then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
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

    getAllValidationRequiredFieldWithDisplayLabel(): any {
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
            "dmNum":                  'DM_NUMBER',
            "changeEffectivity":   'CHANGE_EFFECTIVITY',
            'customerName':           'CUSTOMER_NAME'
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

    prepareCaLines(): any {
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

    getUserCanViewPage ( thisScope, screen ): boolean {
        return ( !thisScope.objectIsEmpty( screen ) && screen.accessType != 'N' );
    }

    canReassign(): boolean {
        return (
            this.domain.cmPwadmin && this.domain.cmPwadmin.alwReassign == 'T' &&
            this.domain.selectedCmListRow && this.domain.selectedCmListRow.cmsn > 0 && this.domain.selectedCmListRow.cmStatus != "VD" &&
            !this.isEditingRecord() && this.isReassignAuthorOnly()
        );
    }

    isReassignAuthorOnly(): boolean {
        return (
            this.domain.getCmType() &&
            this.domain.getCmType().limitReassignToAuthor &&
            (
                this.domain.getCmType().limitReassignToAuthor != "T" ||
                this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.domain.getCmRecord().cmInspector, MODULE_NAME.CM)
            )
        );
    }

    getDefaultContacts( cmRecord): void {
        if ( cmRecord && cmRecord.cmSupplier ) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     cmRecord.cmSupplier,
                "siteCode":     isNullOrEmpty( cmRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : cmRecord.siteCode,
                "businessUnit": cmRecord.businessUnit
            };
            this.changeManagementService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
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

    allowPrintReport(): boolean {
        return this.domain.allSelectedCmListRows && this.domain.allSelectedCmListRows.length > 0;
    }

    isClsAssignedToUser(cmRecord, cmType): boolean {
        return (cmType && cmType.restrictCls && cmType.restrictCls == "T" &&
         cmRecord && cmRecord.cmWhoResp &&
         !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, cmRecord.cmWhoResp, MODULE_NAME.CM));
    }

    drilldownRevisedBy(): void {
        if ( this.isFromUIConfig ) {
            return;
        }
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.lang().REVISED_BY, {
                    drilldownType: INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.getCmRecord().whoModified,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    //update selected row after unlock from another user.
    refreshSelectedRecord(): void {

        let self = this;
        this.domain.isRecordRefreshing = true;

        let params : ChangeManagementRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "cmsn":         this.domain.cmData.cmRecord.cmsn,
        };

        this.changeManagementService.getCmData(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.cmRecord) {
                    this.setCmDataInScreen(data);
                    this.domain.dispatchEvent("CM_RECORD_CHANGED");
                    this.domain.dispatchEvent("RECORD_REFRESHED");
                }
            });
    }

    override hasUnsavedChanges(): boolean {
        $log.info("CM hasUnsavedChanges called - isCmCreating:", this.domain.isCmCreating, "isCmUpdating:", this.domain.isCmUpdating);

        // Check if user is currently creating or updating a CM record
        if (this.domain.isCmCreating || this.domain.isCmUpdating) {
            $log.info("CM has unsaved changes - creating/updating flag is true");
            return true;
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking CM records on confirmed exit");
        // Unlock the current record if it exists
        if (this.getRecordLockedInCurrentSession() && this.getRecordLockedInCurrentSession() !== 0) {
            this.unlockCm(this.getRecordLockedInCurrentSession(), true);
        }
    }
}

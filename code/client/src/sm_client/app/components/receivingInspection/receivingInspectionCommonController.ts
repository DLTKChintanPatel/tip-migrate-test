import { Router } from '@angular/router';
'use strict';
import $log from 'hlog';
import { signal } from '@angular/core';
import { NotificationService } from '../../common/notification/notification.service';
import { FeatureFlagKeys } from '../../common/featureFlag/feature-flag-keys';
import { ReceivingInspectionService } from './receivingInspection.service';
import { ReceivingInspectionDomain, SkipLotModalResultType } from './receivingInspection.domain';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import lodash from 'lodash';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from '../../utils/objectUtils';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from '../../utils/dateUtils';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../baseComponent.controller';
import { TipQaUiElement, TipQaUiEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { uiLayoutUtils } from '../../utils/uiLayoutUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { firstValueFrom } from '../../utils/observableUtils';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { ExtendedRiTransctDTO, RiTransactDTO } from 'src/sm_client/app/common/dataservice/dto/riTransactDTO.model';
import { PartStatusResponseDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusResponseDTO.model';
import { RiClauseDTO } from 'src/sm_client/app/common/dataservice/dto/riClauseDTO.model';
import { RiPoLineItem } from 'src/sm_client/app/common/dataservice/domain/riPoLineItem.model';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { RIIdentificationRecordDTO } from 'src/sm_client/app/common/dataservice/dto/rIIdentificationRecordDTO.model';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';
import { LocationFactoryRelDTO } from 'src/sm_client/app/common/dataservice/dto/locationFactoryRelDTO.model';
import { prepareSingularMessage } from '../../utils/tipUtils';
import { MemoRequestDTO } from '../../common/dataservice/dto/memoRequestDTO.model';
import { listNullOrEmpty } from '../../utils/listUtils';
import { RIIdentificationRequestDTO } from '../../common/dataservice/dto/rIIdentificationRequestDTO.model';

 export class ReceivingInspectionCommonController extends BaseComponentController{
    refreshDataSource = signal<number>(0);
    loading: boolean;
    partNumberMRUValues = signal<any>([]);
    validMatchingSiWithReceiver: boolean;
    selectSIDeferResolve: any;
    autoFillWithSelectedSI: boolean;
    selectedSIRecord: any;
    riSelectSIModalHasClosed: boolean;
    canCreateSiModule = signal<boolean>(false);
    canCreateSiSetup = signal<boolean>(false);
    isCustomElementUpdated: boolean;
    saveFunction: Function;
    transactList: RiTransactDTO[];
    siteCodes: string[];
    userAcceptedWarnings: string[];
    reinspectionConfirmed: any;
    validData: boolean;
    confirmMessage: string;
    messageKey: string;
    processReport: any = {};
    detailedMeasurementDisable = signal<boolean>(false);
    srPartStatusData: PartStatusResponseDTO;
    hasCustomElement: boolean;
    customDataDivArray: any;
    isFromRiUIConfig: boolean;
    criticalView = signal<TipQaUiElement[]>([]);
    RIDrawerView = signal<TipQaUiElement[]>([]);
    revisionView = signal<TipQaUiElement[]>([]);
    performNextStep: any;
    isModifyKeyDataOkClicked: boolean;
    keyDataOriginalData: RiTransactDTO[];
    previewCriteriaFields: any = {};
    fromKeyData: boolean;
    purchasingDetailsConfig: TipGridConfig<any>;
    clauseList = signal<RiClauseDTO[]>([]);
    riPoLineItem: RiPoLineItem;
    disableAttachSettings: any;
    poLineAttachSettings: any;
    clauseAttachSettings: any;
    clauseIdNotesText: any;
    saveKeyDataToDbFunction: Function;
    state: string;
    poLineText: any;
    poLineHeaderText: any;
    riSubTierAssociationsToSave:any;
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    zoomElement: TipQaUiElement;
    zoomMemoForm: TipZoomMemoFormComponent;
    recordLockIsProcessing: boolean = false;
    printOnlyCriteriaDisable = signal<boolean>(false);
    isInitiatingRI: boolean;
    perFormNextStepOnSkipLotCancel: (isFromSkipLot: boolean) => void;

    constructor(name: string, public receivingInspectionService: ReceivingInspectionService, public domain: ReceivingInspectionDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, public loadRiSetupData: boolean = true, router: Router) {
        super(name,  tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        if (!this.domain.startMs) {
            this.domain.startMs = this.angularDataService.getStartMs();
        }

        this.userData = this.angularDataService.getUser().getUserData(); this.receivingInspectionService = receivingInspectionService;
        this.partNumberMRUValues.set(this.angularDataService.getMRUList("partNumberMRU"));

        if (!this.domain.riPwadmin) {
            this.getRiPwadmin();
        }
        this.subscribeToEventQueueService(this.domain, "UPDATE_LANG", (event) => {
            // Language update handled via lang() linkedSignal in base class
        });

        // Performance optimization: Only clear riSetup when FIRST entering RI from outside, not on tab changes
        // Check if we're truly coming from outside RI module (not just switching between RI tabs)
        const currentState = this.tipSharedService.stateInfoService.getCurrentState();
        const previousState = this.tipSharedService.stateInfoService.getPreviousState();
        const isComingFromOutsideRI = !isNullOrUndefined(previousState)
            && !previousState.includes('receivinginspection')
            && !previousState.includes('app.nonconformance');
        const isStayingWithinRI = currentState?.includes('receivinginspection');

        // Only clear riSetup if coming from outside AND not staying within RI tabs
        if (isComingFromOutsideRI && !objectIsEmpty(this.domain.riSetup)) {
            //this.domain.clear();  //Doing so RI doesn't work if user use MRU to come to RI screen
            this.domain.setRiSetup({});
            this.clearSourceInspQueryCheckBox();
        }

        this.loading = false;
        this.domain.isScreenReadOnly = true;
        if (this.userData && this.userData.menuAccessMap["RIfrmRIInspect2"] && this.userData.menuAccessMap["RIfrmRIInspect2"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }
        this.domain.readOnlyRiRecord = this.isReadOnlyInspectionRecord();

        // Performance optimization: Si/createBegin should only be called once per RI session (avoids redundant calls during tab navigation and modal loading)
        // domain.riSetup is a singleton cached at root level, shared across all RI components
        // Modal components (RIInitiation, RISkipLot, etc.) should NOT make this call - data is already cached from parent/list components
        const isModalComponent = this.name && (
            this.name === 'RIInitiation' ||
            this.name === 'RISkipLot' ||
            this.name === 'RISerialNumber' ||
            this.name === 'riTraceableElementSelect' ||
            this.name === 'RITraceability' ||
            this.name === 'RiNcHistory' ||
            this.name === 'riSelectSI' ||
            this.name === 'riLabel'
        );

        if (!isModalComponent && (objectIsEmpty(this.domain.riSetup) || this.loadRiSetupData)) {
               this.riSetupData();
        } else {
            this.canCreateSiSetup.set(this.domain.riSetup.activateSrcInsp == 'T');
        }

        if (objectIsEmpty(this.domain.riPwAdmin)) {
            this.getPwAdmin();
        } else {
            this.canCreateSiModule.set(this.domain.riPwAdmin && this.domain.riPwAdmin.recordSourceInsp == 'T');
        }

        super.activate();
        this.validateUnAuthorizedAccess("RIfrmRIInspect2");
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    reinspectRecord() {
        this.domain.modifiedRiIdentRec.riRecord.reinspect = 'T';
        this.criticalView().forEach(obj => {
            if (obj.bindValue == 'reinspect') obj.isReadOnly = true;
        });
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView());
    }

    /**Called when user click on Add Data segment from NC Type setup */
    addDataSegment() {
        let findFormParams = {
            "appliesTo": "RI"
        };

        this.dataSegmentFindForm.loadComponent().then(element => {
            element.showFindForm(findFormParams);
        });
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.domain.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                   this.tipSharedService.messageDialogBoxService.show(this.lang().DUPLICATE_DATA_SEGMENT_IN_TAB, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd = lodash.cloneDeep(selectedElements[i]);
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.RIDrawerView.update(arr => [...arr, newElementToAdd]);
                    this.domain.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.domain.dispatchEvent("ADD_RI_DATA_SEGMENT");
                }
            }
        }
    }

    updateCustomElementValidations(self) {
        if (this.domain.lookUpUIElementById) {
            for (let key of this.domain.lookUpUIElementById.keys()) {
                if (this.domain.lookUpUIElementById.get(key).isCustomElement) {
                    if ( this.name == "receivingInspectionIdentification") {
                        if (this.domain.lookUpUIElementById.get(key).orignalCanFlowOver != this.domain.lookUpUIElementById.get(key).canFlowOver) {
                            this.domain.lookUpUIElementById.get(key).orignalCanFlowOver = this.domain.lookUpUIElementById.get(key).canFlowOver;
                            this.isCustomElementUpdated = true;
                        }
                        if (this.domain.lookUpUIElementById.get(key).orignalIsLocked != this.domain.lookUpUIElementById.get(key).isLocked) {
                            this.domain.lookUpUIElementById.get(key).orignalIsLocked = this.domain.lookUpUIElementById.get(key).isLocked;
                            this.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    isSegmentLabelEditAllowed(): boolean {
        return this.isFromRiUIConfig;
    }

    resetSegmentLabelEditEnabled(): void {
        this.domain.lookUpUIElementById.forEach((element) => {
            element.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        });
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(elementToView, isFieldReadOnly = false) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        isFieldReadOnly = isFieldReadOnly || this.isFromRiUIConfig || this.domain.isScreenReadOnly;
        elementToView.isReadOnly = isFieldReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        if (this.isSegmentLabelEditAllowed()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.isCustomElementUpdated = true;
                this.domain.updateRiSetup();
            };
        }

        if (this.name == "receivingInspectionIdentification") {
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            elementToView.isLocked = elementToView.isLocked === "T" ? true : false;
            //copy original value forcanFlowOver
            elementToView.orignalCanFlowOver = lodash.cloneDeep(elementToView.canFlowOver);
            elementToView.originalIsLocked = lodash.cloneDeep(elementToView.isLocked);
        }

        if (this.isFromRiUIConfig) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                //todo
                this.domain.updateRiSetup();
            };
        }

        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEvent = this.startStampClickEvent.bind(this);
        }

        if (this.name == "receivingInspectionIdentification") {
            elementToView.isFlowOverIconVisible = true;
            if (elementToView.elementType === 'receiverInterface') {
                elementToView.isLockIconVisible = true;
                elementToView.maxlength = 50;
            }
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
        elementToView.dataSource = this.domain.customElementData();
        elementToView.ngChangeEvent = this.valueChanged.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoForm.bind(this);
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.domain.customElementData.update(d => ({...d, [elementToView.bindValue]: elementToView.defaultSelectedOption}));
        } else {
            this.domain.customElementData.update(d => ({...d, [elementToView.bindValue]: null}));
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.domain.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isFieldReadOnly);

            elementToView.attachmentSaveEvent = this.attachmentbarWithTextareaSegmentModified.bind(this);
        }
    }

    attachmentbarWithTextareaSegmentModified(attachmentGrp: number, element: TipQaUiElement) {
        element.attachmentSettings.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    getAttachmentSettings(isFieldReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          isFieldReadOnly,
            "moduleType":          "RI",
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

    /**Load custom element in screen */
    loadCustomElements ( isFieldReadOnly = false ) {
        let params = {
            "moduleFk":     1,
            "moduleRev":    this.domain.riSetup.risetupSn,
            "moduleSn":     this.domain.riSetup.risetupSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "RI",
            "screenName":   this.name
        };
        // this.customDataCaptureView = [];
        this.domain.customElementData.set({});
        if (params.moduleFk && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.receivingInspectionService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.customDataDivArray = [];
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i], isFieldReadOnly);
                            this.RIDrawerView.update(arr => [...arr, data.elements[i]]);
                            this.customDataDivArray.push(data.elements[i].id);
                        }
                    }
                }
                return new Promise<any> ((resolve)=>{ resolve([])})
            });
        } else {
            return new Promise<any> ((resolve)=>{ resolve([])})
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData () {
        let elementIdList = [];
        if ( this.domain.lookUpUIElementById ) {
            for ( let key of this.domain.lookUpUIElementById.keys() ) {
                if ( this.domain.lookUpUIElementById.get(key) && this.domain.lookUpUIElementById.get(key).isCustomElement ) {
                    elementIdList.push( this.domain.lookUpUIElementById.get(key).elementId );
                }
            }
        }

        let risn = null;
        let businessUnit = null;
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.risn) {
            risn = this.domain.modifiedRiIdentRec.riRecord.risn;
            businessUnit = this.domain.modifiedRiIdentRec.riRecord.businessUnit;
        } else if (this.domain.riIdentRec && this.domain.riIdentRec.riRecord && this.domain.riIdentRec.riRecord.risn) {
            risn = this.domain.riIdentRec.riRecord.risn;
            businessUnit = this.domain.riIdentRec.riRecord.businessUnit;
        }

        this.clearCustomDataElementValues(this.domain.lookUpUIElementById);

        if (risn != null && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "risn":         risn,
                "screenName":   this.name,
                "businessUnit": businessUnit
            };
            return this.receivingInspectionService.getSavedCustomElementDataForRi( params ).subscribe( data => {
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                   this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.customElementsData && data.customElementsData.length > 0) {
                        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( data.customElementsData );
                        this.assignCustomDataToElement(data.customElementsData,null,null);
                    } else {
                        //no custom data has been collected, try to flow data to matching segments from item master record
                        if (!isNullOrEmpty(this.domain.currentSelectedRI.partNumber)) {
                            this.handleFlowableCustomElementFromItemMaster(this.domain.currentSelectedRI.partNumber);
                        }
                    }
                }
            } );
        }
    }

    /** Clears the values for custom data elements */
    clearCustomDataElementValues(elementIdList) {
        for (let i = 0; i < elementIdList.length; i++) {
            for (let key of this.domain.lookUpUIElementById.keys()) {
                if (elementIdList[i] == this.domain.lookUpUIElementById.get(key).elementId) {
                    switch (this.domain.lookUpUIElementById.get(key).elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            this.domain.customElementData.update(d => ({...d, [elementIdList[i]]: ''}));
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            this.domain.customElementData.update(d => ({...d, [elementIdList[i]]: ''}));
                            if (this.domain.lookUpUIElementById.get(key).attachmentSettings) {
                                this.domain.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = null;
                            }
                            break;
                        case 'number':
                            this.domain.customElementData.update(d => ({...d, [elementIdList[i]]: ''}));
                            break;
                        case 'date':
                        case 'datetime':
                            this.domain.customElementData.update(d => ({...d, [elementIdList[i]]: ''}));
                            break;
                        case 'timeControlled':
                            this.domain.customElementData.update(d => ({...d, [elementIdList[i]]: '', [elementIdList[i].elementId + 'ev2']: '', [elementIdList[i].elementId + 'ev3']: ''}));
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb, moduleName, isFromOtherModule ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key of this.domain.lookUpUIElementById.keys() ) {
                    if ( dataFromDb[i].elementId == this.domain.lookUpUIElementById.get(key).elementId ) {
                        switch ( this.domain.lookUpUIElementById.get(key).elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                            case 'receiverInterface':
                                this.domain.customElementData.update(d => ({...d, [dataFromDb[i].elementId]: dataFromDb[i].textValue}));
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    let params: MemoRequestDTO = {
                                        "businessUnit": this.userData.businessUnit,
                                        "moduleType":   isFromOtherModule ? moduleName : "RI",
                                        "rStatus":      'A',
                                        "mtsn":         dataFromDb[i].textMtsn
                                    };
                                    this.receivingInspectionService.getMemoText(params).subscribe(data => {
                                        const previousMemoText = this.domain.customElementData()[dataFromDb[i].elementId];
                                        this.domain.customElementData.update(d => ({...d, [dataFromDb[i].elementId]: data.text}));
                                        this.domain.lookUpUIElementById.get(key).memoTextOriginal = isFromOtherModule ? lodash.cloneDeep(previousMemoText) : lodash.cloneDeep(data.text);
                                        this.domain.lookUpUIElementById.get(key).textMtsn = dataFromDb[i].textMtsn;
                                    });
                                } else {
                                    this.domain.customElementData.update(d => ({...d, [dataFromDb[i].elementId]: ''}));
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    if (isFromOtherModule) {
                                        this.copyAttachmentFromSourceModuleToDestModule(moduleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                            "RI", this.userData.businessUnit).then(data => {
                                            this.domain.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = data;
                                        });
                                    } else {
                                        this.domain.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                    }
                                }
                                break;
                            case 'number':
                                this.domain.customElementData.update(d => ({...d, [dataFromDb[i].elementId]: dataFromDb[i].numberValue}));
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                this.domain.customElementData.update(d => ({...d, [dataFromDb[i].elementId]: frmtDateToDate(dataFromDb[i].dateValue)}));
                                break;
                            case 'timeControlled':
                                this.domain.customElementData.update(d => ({...d,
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
    getMemoTextByMtsn( mtsn ) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'RI',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.receivingInspectionService.getMemoText(params)).then( data => {
            if (data) {
                return data;
            }
        });
    }

    /**Save custom element data in DB*/
    saveCustomElementsData () {
        let dataToSave = this.createCustomElemenetDataDto();
        return new Promise((resolve, reject) => {
            if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.risn) {
                let params = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "risn":               this.domain.modifiedRiIdentRec.riRecord.risn,
                    "screenName":         this.name
                };
                this.receivingInspectionService.saveCustomElementDataForRi(params).subscribe(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    resolve([]);
                });
            } else {
                resolve([]);
            }
        });
    }

    /**Create custom element data dto for save request*/
    createCustomElemenetDataDto () {
        let customElementDataDTO = [];
        let customElementData = this.domain.customElementData();
        if ( customElementData ) {
            for ( let key in customElementData ) {
                if ( key.includes('ev2') && !customElementData[key.replace('ev2', '')]) {
                    const newKey = key.replace('ev2', '');
                    this.domain.customElementData.update(d => ({...d, [newKey]: ''}));
                }
                if ( key.includes('ev3') && !customElementData[key.replace('ev3', '')]) {
                    const newKey = key.replace('ev3', '');
                    this.domain.customElementData.update(d => ({...d, [newKey]: ''}));
                }
            }
            customElementData = this.domain.customElementData();
            for ( let key in customElementData ) {
                const parsedKey = parseInt(key);
                if (!key.includes('ev2') && !key.includes('ev3') && this.domain.lookUpUIElementById.get(parsedKey)) {
                    let data: any = {};
                    data.elementId = parsedKey;
                    data.guiElementsFk = this.domain.lookUpUIElementById.get(parsedKey).guiElementsPk;
                    switch ( this.domain.lookUpUIElementById.get(parsedKey).elementType ) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                        case 'receiverInterface':
                            data.textValue = customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = customElementData[key];
                            if (data.memoText != this.domain.lookUpUIElementById.get(parsedKey).memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            } else {
                                data.textMtsn = this.domain.lookUpUIElementById.get(parsedKey).textMtsn;
                            }
                            if ( this.domain.lookUpUIElementById.get(parsedKey).attachmentSettings && this.domain.lookUpUIElementById.get(parsedKey).attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.domain.lookUpUIElementById.get(parsedKey).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm( customElementData[key], true ) : null;
                            break;
                        case 'timeControlled':
                            data.startTime = customElementData[key + 'ev2'] ? frmtDateToDate( customElementData[key + 'ev2'], true ) : null;
                            data.endTime = customElementData[key + 'ev3'] ? frmtDateToDate( customElementData[key + 'ev3'], true ) : null;
                            data.elapsedTime = customElementData[key] ? frmtDateToDate( customElementData[key], true ) : null;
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
        for (let element of this.domain.lookUpUIElementById.keys()) {
            if (this.domain.lookUpUIElementById.get(element).isCustomElement) {
                let spec: any = {};
                spec.elementId = this.domain.lookUpUIElementById.get(element).elementId;
                spec.isRequired = this.domain.lookUpUIElementById.get(element).isRequired ? "T" : "F";
                spec.canFlowOver = this.domain.lookUpUIElementById.get(element).canFlowOver ? "T" : "F";
                spec.isLocked = this.domain.lookUpUIElementById.get(element).isLocked ? "T" : "F";
                spec.segmentLabel = this.domain.lookUpUIElementById.get(element).segmentLabel;
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          1,
                "moduleRev":         this.domain.riSetup.risetupSn,
                "moduleName":        "RI",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.receivingInspectionService.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang()[message] ? this.lang()[message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    riSetupData() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.receivingInspectionService.getSIConfig(params)
            .subscribe(result => {
                if (result.message) {
                    this.navigate(['error'], { "data": result.message });
                } else {
                    this.domain.setRiSetup(result.riSetup);
                    this.canCreateSiSetup.set(result.riSetup.activateSrcInsp == 'T');
                }
            });
    }

    getPwAdmin() {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        return firstValueFrom(this.receivingInspectionService.getSiPwAdmin(params))
            .then(data => {
                if (data.message) {
                    this.navigate(['error'], { "data": this.getVariMessage(data.message) });
                } else {
                    this.domain.setRiPwAdmin(data.riPwAdmin);
                    this.canCreateSiModule.set(data.riPwAdmin && data.riPwAdmin.recordSourceInsp == 'T');
                    this.refreshDataSource.set(this.refreshDataSource() + 1);
                }
            });
    }

    getInspStatus() {
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
            return this.domain.modifiedRiIdentRec.riRecord.inspStatus;
        } else if (this.domain.currentSelectedRI) {
            return this.domain.currentSelectedRI.inspStatus;
        } else {
            return null;
        }
    }

    isReadOnlyInspectionRecord() {
        if (this.domain.currentSelectedRI && this.domain.riPwadmin) {
            if (this.domain.currentSelectedRI.inspOrigin == "S" &&  this.domain.riPwadmin.allowUserToEditSrcInsp == 'F') {
                return true;
            }
        }
        return false;
    }

    checkNavigationValidity() {
        let tabs = [ "receivingInspectionIdentification", "receivingInspectionCriteria", "nonTraceableResultRI", "traceableResultRI" ];
        if (tabs.indexOf(this.name) > -1) {
            return this.domain.recordIsEdited;
        }
        return false;
    }

    checkStateToSaveModifiedData (leavingState: string, goingCheck?: boolean) {
        let tabs = [ "receivinginspectionidentification", "receivinginspectioncriteria", "nontraceableresult", "traceableresult" ];
        for( let i = 0 ; i < tabs.length; i++ ) {
            if(leavingState.includes(tabs[i])) {
                return goingCheck ? false : this.domain.recordIsEdited;
            }
        }
        return goingCheck ? this.domain.recordIsEdited : false;
    }

    subscribeRecordLockUpdate(record) {
        //GT process is implemented differently than other module.
        if (this.notificationService) {
            if (record && record.risn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("RI" + record.risn + this.userData.businessUnit, this);
            }
            this.manageSubscription("RI" + record.risn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
        }
    }

    unlockRecord ( risn: number, cleanup?: any, hideLoadPanel?: any ) {
        if (risn != 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       risn,
                "moduleCode":   "RI"
            };
           this.receivingInspectionService.unLockRecord( params, cleanup ).subscribe();
            this.updateLockStatus(0, false);
        }
    }

    lockRiRecord( risn: number ) {
        if (this.domain.lockedSn != risn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            return this.lockRecord(risn).then(result => {
                this.recordLockIsProcessing = false;
                return result;
            });
        } else {
            return Promise.resolve(null);
        }
    }

    lockRecord ( lockSn ) {
        if (lockSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "RI"
            };
            return firstValueFrom(this.receivingInspectionService.lockRecord(params)).then( result => {
                if (result && result && result.lockStatus) {
                    if ( result.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.lockStatus);
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("RI", lockSn).then(() => {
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
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.lockStatus);
                        this.updateLockStatus(0, true);
                    }
                    return result.lockStatus;
                }

                return null;
            });
        }
    }

    checkRecordLockStatus(lockSn) {
        let previouslock = lodash.cloneDeep(this.domain.lockedByOther);
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "RI"
        };
        return firstValueFrom(this.receivingInspectionService.recordLockStatus(params)).then( result => {
            if (result && result) {
                if ( result.isLocked && result.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result);
                    this.updateLockStatus(0, true);
                } else if ( result.isLocked && result.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result);
                    if (result.lockedInOtherSession === 'T') {
                        return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("RI", lockSn).then(() => {
                                    return result;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return result;
                        });
                    } else {
                        this.updateLockStatus(lockSn, false);
                    }
                } else {
                    if(previouslock) {
                        this.domain.isRecordRefreshing = true;
                        this.domain.dispatchEvent("RECORD_REFRESHED");
                    }
                    this.updateLockStatus(0, false);
                }
                return result;
            }
            return null;
        });
    }

    onNotificationArrived(data, topic?) {
        // TFS 2630672 (feature-flagged): Defensive scope check — only act on lock events that belong
        // to the RI record currently in context. If this controller has been destroyed (user
        // navigated away, e.g. to the SFE dashboard) or the event is for a different/no record,
        // ignore it so we never raise an RI lock popup outside the RI module. Disabled → original
        // behavior (no guard; the handler processes every delivered event).
        if (this.notificationService?.featureFlagService?.isEnabled(FeatureFlagKeys.RI_LOCK_CLEANUP_ON_DESTROY)) {
            if (this.isActive === false) { return; }
            if (topic) {
                const currentRisn = this.domain.currentSelectedRI?.risn;
                const expectedTopic = currentRisn ? "RI" + currentRisn + this.userData.businessUnit : null;
                if (!expectedTopic || topic !== expectedTopic) { return; }
            }
        }

        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther = true;
           this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            });
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(data);
            this.handleRecordLockForSameUserOnNotificationArrived(data, "RI", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":         this.tipSharedService.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.clearRecordChanged()
            });
        }
    }

    clearRecordChanged() {
        this.domain.recordIsEdited = false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.lang().SAVE_DATA_WARNING;
       this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    valueChanged() {
        if (!this.loading) {
            this.domain.recordIsEdited = true;
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if(!this.domain.isInitiationStarted || this.checkStateToSaveModifiedData(transitionInfo.goingToState, true)) {
                    if (this.checkStateToSaveModifiedData(transitionInfo.leavingState, false)) {
                        doLogout = false;
                        this.warningMessage = this.lang().SAVE_DATA_WARNING;
                        this.openSaveCancelWarningModal();
                    } else {
                        // Performance optimization: Only unlock from the component that's actually leaving (avoids 3 redundant unlockRecord calls per tab change)
                        // All active components (List, Identification, Criteria, Results) have registered transition hooks that fire on ANY state change
                        // Check if THIS component's state is the one being left before unlocking
                        const isLeavingThisComponent = transitionInfo.leavingState?.toLowerCase().includes(this.name.toLowerCase());

                        if (this.name != 'receivingInspection' && isLeavingThisComponent) {
                            this.unlockRecord(this.domain.currentSelectedRI.risn);
                            this.domain.lockedByOther = false;
                            if (this.notificationService) { //This is being called from RiInspectionModals so we need to skip the execution if it's not defined
                                this.notificationService.unsubscribe("RI" + this.domain.currentSelectedRI.risn + this.userData.businessUnit, this);
                            }
                        }
                    }
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                doLogout = false;
                break;
        }
        return doLogout;
    }

    doFocus(focusId?: string) {
        this.domain.focusId = focusId? focusId: this.domain.focusId;
        if (this.domain.focusId) { //set focus for validation.
            setTimeout(() => {
                $('#' + this.domain.focusId + this.domain.suffixFocusId).trigger('focus');
                this.domain.focusId = "";
                this.domain.suffixFocusId = "";
            }, 300);
        }
    }

    isSerialized() {
        //return this.domain.modifiedRiIdentRec.riRecord && (this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T' || this.domain.modifiedRiIdentRec.riRecord.isLotSerial == 'T');
        //currently have incorrect data (40204 - jmw said just to look at is serialized for now - rjs)
        return this.domain.modifiedRiIdentRec.riRecord && (this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T');
    }

    isTraceable() {
        return this.isSerialized() || (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isLotControlled == 'T');
    }

    updateHostOrderNumber(transactList) {
        let hostNumberByQty = {};
        if (this.domain.modifiedRiIdentRec.deliveryDateDetail &&
            this.domain.modifiedRiIdentRec.deliveryDateDetail.length > 0 && this.domain.modifiedRiIdentRec.riRecord &&
            this.isHostNumberPopulationRequired()) {
            for (let shipment of this.domain.modifiedRiIdentRec.deliveryDateDetail) {
                if (shipment.hostOrderNumber && !hostNumberByQty[shipment.hostOrderNumber]) {
                    hostNumberByQty[shipment.hostOrderNumber] = shipment.lotQty;
                } else if (shipment.hostOrderNumber) {
                    hostNumberByQty[shipment.hostOrderNumber] = hostNumberByQty[shipment.hostOrderNumber] + shipment.lotQty;
                }
            }
            if (!objectIsEmpty(hostNumberByQty)) {
                transactList.forEach(element => {
                    let hostOrderNumber = this.getNextAvailableHostOrderNumber(hostNumberByQty, element.qtySn);
                    if (!element.hostOrderNumber) {
                        element.hostOrderNumber = hostOrderNumber;
                    }
                });
            }
        }
    }

    isHostNumberPopulationRequired() {
        let isTraceFromHostNotEmpty = !isNullOrEmpty(this.domain.modifiedRiIdentRec.riRecord.traceFromHost);
        let isOracleMrpType = this.domain.modifiedRiIdentRec.riRecord.hostMrpType === 'ORACLE';
        let sendLotOrSerialToOracle = (this.userData?.businessUnitObj?.oraMaterialLotTransaction == 'T' ||
            this.userData?.businessUnitObj?.oraRiSerialTrans == 'T');
        if (isTraceFromHostNotEmpty || (isOracleMrpType && sendLotOrSerialToOracle)) {
            return true;
        }
        return false;
    }

    getNextAvailableHostOrderNumber(hostNumberByQty, qtySn) {
        for (let hostOrderNumber in hostNumberByQty) {
            if (hostNumberByQty[hostOrderNumber]) {
                hostNumberByQty[hostOrderNumber] = hostNumberByQty[hostOrderNumber] - (qtySn ? qtySn : 1);
                return hostOrderNumber;
            }
        }
        return null;
    }

    saveRITransactList(serialOnly = false, deleteMissing?, doValidation?:any) {
        deleteMissing == null ? deleteMissing = false : deleteMissing;
        this.saveFunction = this.saveRITransactList;
        return new Promise((resolve, reject) => {
            this.updateHostOrderNumber(this.transactList);
            let params = {
                "serialOnly":           !!serialOnly,
                "businessUnit":         this.domain.modifiedRiIdentRec.riRecord.businessUnit,
                "risn":                 this.domain.modifiedRiIdentRec.riRecord.risn,
                "transactList":         lodash.cloneDeep(this.convertDateForRiTransactRecord(this.transactList)),
                "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : [],
                "deleteMissing":        deleteMissing,
                "doValidation":         doValidation
            };

            this.receivingInspectionService.saveRITransactList(params).subscribe(data => {
                if (data.message) {
                    return this.handleTransactListValidation(data.message, serialOnly).then((res:any) => {
                        res.yes = this.reinspectionConfirmed;
                        resolve(res);
                    }).catch(err => {
                        reject(err);
                    });
                } else {
                    this.domain.modifiedRiIdentRec.transactList = data.transactList;
                    this.domain.modifiedRiIdentRec.userAcceptedWarnings = this.userAcceptedWarnings;
                    this.userAcceptedWarnings = [];

                    resolve(data);
                }
            }, error => {
            });
        });
    }

    // Transaction Validation part
    handleTransactListValidation(message, serialOnly?: any) {
        return new Promise((resolve, reject) => {
            let errors;
            let isJson = true;
            let self = this;
            try {
                errors = JSON.parse(message);
            } catch (e) {
                isJson = false;
            }
            if (message.indexOf("exception") >= 0 || !isJson) {
                if (this.lang()[message]) {
                    this.warningMessage = this.lang()[message];
                } else {
                    this.warningMessage = message;
                }
               this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        reject(response);
                    }
                });
            } else {
                this.validData = true;
                this.domain.savedDataConfirmMsgs = [];
                this.userAcceptedWarnings = [];

                let str = "";
                let errorMsg = "";
                let ekey = "";
                let dkey = "";

                Object.keys(errors).forEach(key => {
                    let valType = errors[key][0];
                    if (valType == 'V' || valType == 'N') {
                        this.validData = false;
                        ekey = errors[key][1];
                        str = this.lang()[ekey];
                        dkey = key;
                        if (this.lang()[dkey]) {
                            errorMsg += (str.replace("%1%", this.lang()[dkey]) + '\n');
                        } else {
                            errorMsg += (str.replace("%1%", dkey.split(', ').map(part => this.lang()[part]).join(', ')) + '\n');
                        }
                    } else {
                        ekey = errors[key][1];
                        let pair = [ key, ekey ];
                        this.domain.savedDataConfirmMsgs.push(pair);
                    }
                });

                if (!this.validData) {
                    // If there are Errors, user cannot continue.
                    this.domain.savedDataConfirmMsgs = [];
                    this.warningMessage = errorMsg;
                    this.isModifyKeyDataOkClicked = false;
                   this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            reject(response);
                        }
                    });
                } else {
                    // If there are Warnings, user must accept them to continue
                    if (this.domain.savedDataConfirmMsgs.length != 0) {
                        this.showNextTransactionWarningMessage(serialOnly).then(res => resolve(res)).catch(err => reject(err));
                    } else {
                        this.isModifyKeyDataOkClicked = false;
                        resolve("");
                    }
                }
            }
        });
    }

    generateMessageUsingMultipleKeys(commaSeperatedKeys) {
        if (commaSeperatedKeys.includes(",")) {
            let str_array = commaSeperatedKeys.split(',');
            for (let i = 0; i < str_array.length; i++) {
                str_array[i] = str_array[i].replace(" ", "");
                str_array[i] = this.lang()[str_array[i]] ? this.lang()[str_array[i]] : str_array[i];
            }
            let strValue = str_array.join();
            return strValue;
        } else {
            let value = this.lang()[commaSeperatedKeys] ? this.lang()[commaSeperatedKeys] : commaSeperatedKeys;
            return value;
        }
    }

    showNextTransactionWarningMessage(serialOnly) {
        return new Promise((resolve, reject) => {
            if (this.domain.savedDataConfirmMsgs.length) {
                let key = this.domain.savedDataConfirmMsgs[0][0];
                let ekey = this.domain.savedDataConfirmMsgs[0][1];
                let dkey = key;
                let messageToReplace = this.generateMessageUsingMultipleKeys(dkey);
                this.domain.focusId = key;
                let createWarningMessage = this.lang()[ekey];
                createWarningMessage = createWarningMessage.replace("%1%", messageToReplace);
                this.confirmMessage = createWarningMessage;
                this.messageKey = ekey;
               this.tipSharedService.messageDialogBoxService.show(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        reject(response);
                    } else {
                        if (this.messageKey == 'DUP_SN_FOR_INSPECT_WARN') {
                            this.reinspectionConfirmed = true;
                        }
                        this.userAcceptedWarnings.push(this.domain.focusId);
                        this.domain.savedDataConfirmMsgs.splice(0, 1);
                        this.showNextTransactionWarningMessage(serialOnly).then(res => resolve(res)).catch(err => reject(err));
                    }
                });
            } else if (this.isModifyKeyDataOkClicked) {
                this.saveKeyDataToDbFunction();
            } else {
                this.saveFunction(serialOnly, true).then(res => resolve(res)).catch(err => reject(err));
            }
        });
    }

    isTraceControlled() {
        let isTracebleRI = false;
        if (this.domain.modifiedRiIdentRec) {
            isTracebleRI = (this.domain.modifiedRiIdentRec.riRecord?.isSerialized == 'T' ||
                            (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord?.isSerialized == 'T') ||
                            this.domain.modifiedRiIdentRec.riRecord?.isLotControlled == 'T' ||
                            (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord?.isLotControlled == 'T') ||
                            (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length > 0));
        }
        if (!isTracebleRI && this.domain.currentSelectedRI) {
            isTracebleRI = (this.domain.currentSelectedRI.isSerialized == 'T' ||
                            this.domain.currentSelectedRI.isLotControlled == 'T' ||
                            (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length > 0));
        }
        isTracebleRI = isNullOrUndefined(isTracebleRI)? false: isTracebleRI;
        return isTracebleRI;
    }

    includeInspectionCriteriaChanged() {
        if (this.processReport.includeInspectionCriteria == false) {
            this.processReport.includeDetailedMeasurement = false;
            this.detailedMeasurementDisable.set(true);
        } else {
            this.detailedMeasurementDisable.set(false);
        }
        this.setPrintOnlyCriteriaState();
    }

    setPrintOnlyCriteriaState(): void {
        let isIncludeInspectionCriteria: boolean = this.processReport.includeInspectionCriteria == true;
        const reportOptionSelected: boolean = this.processReport?.reportOption == 'selectedCurRi';
        let criteriaLoaded: boolean = this.domain.RICriteriaListData && this.domain.RICriteriaListData.length > 0;
        const inspStatus = this.getInspStatus();
        if (reportOptionSelected && isIncludeInspectionCriteria) {
            if (inspStatus == 'W') {
                if (criteriaLoaded && this.domain.previewCriteriaLoaded) {
                    this.processReport.printOnlyCriteria = true;
                    this.printOnlyCriteriaDisable.set(false);
                } else {
                    this.processReport.printOnlyCriteria = false;
                    this.printOnlyCriteriaDisable.set(true);
                }
            } else if (inspStatus == 'C' || inspStatus == 'S') {
                this.processReport.printOnlyCriteria = false;
                this.printOnlyCriteriaDisable.set(false);
            }
            else {
                this.processReport.printOnlyCriteria = false;
                this.printOnlyCriteriaDisable.set(true);
            }
        } else {
            this.processReport.printOnlyCriteria = false;
            this.printOnlyCriteriaDisable.set(true);
        }
        this.printOnlyCriteriaChanged();
    }

    onReportOptionChange(): void {
        this.setPrintOnlyCriteriaState();
    }

    printOnlyCriteriaChanged(): void {
        if (this.processReport.printOnlyCriteria) {
            this.processReport.includePurchasingDetail = false;
            this.processReport.printBarcodeForEachSN = false;
        }
    }

    validateRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        }
        return isValid;
    }

    validateAssociatedSubTierSuppliers() {
        let partStatusRequestDTO = {
            "partNumber":     this.domain.currentSelectedRI.partNumber,
            "businessUnit":   this.userData.businessUnit,
            "supplierNumber": this.domain.currentSelectedRI.supplier,
            "siteCode":       this.domain.currentSelectedRI.siteCode,
        };
        return firstValueFrom(this.receivingInspectionService.getPartStatusRecord(partStatusRequestDTO))
            .then(data => {
                if (data.message) {
                    let msg = data.message;
                    this.showWarningMessage(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.srPartStatusData = data;
                    if (this.domain.currentSelectedRI.inspStatus == "C" ||
                        this.srPartStatusData.usesSubTierSuppliers == 'F' ||
                        (this.domain.riSetup.activateSubTierSupplier == "R" &&
                        this.domain.currentSelectedAssociatedSubTierSuppliers.length == 0)) {
                        let msg = this.lang().PART_RECEIVED_IS_FLAGED_FOR_USING_SUB_TIER_SUPPLIER_AND_SYSTEM_IS_SETUP_TO_REQUIRE_SUB_TIRE_ENTRY;
                        msg = msg.replace("%1%", this.domain.currentSelectedRI.partNumber);
                        this.showWarningMessage(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    } else {
                        return true;
                    }
                }
            });
    }

    showWarningMessage(msg, decision) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    getInstructionMemoText(mtsn, critCode, critRev, critType, critSN, critBU): Promise<string> {
        if (!mtsn || mtsn == 0) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO = {
                    "critType":        critType,
                    "critSN":          critSN,
                    "critCode":        critCode,
                    "critRev":         critRev,
                    "businessUnit":    critBU,
                    "reqCritApproval": this.domain.riSetup.reqCritApproval,
                    "memoRequestDTO":  {
                        "moduleType":   "RI",
                        "rStatus":      "A",
                        "mtsn":         mtsn,
                        "businessUnit": critBU
                    }
                };
                this.receivingInspectionService.getRiInstructionMemoText(riMemoTextRequestDTO).subscribe(data => {
                    data = data;
                    if (data.message) {
                        rej(this.getVariMessage(data.message));
                    } else {
                        res(data.memoHtml);
                    }
                });
            } else {
                res('');
            }
        });
    }

    updateTransactList(e) {
        let data = e.data;
        let deleteMissing = e.deleteMissing;
        this.transactList = lodash.cloneDeep(data);
        this.transactList.forEach(item => {
            item.shelfLifeExpire =dateToFrmtDate(item.shelfLifeExpire);
        });
        this.saveRITransactList(false, deleteMissing).then((res:any) => {
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isLotControlled = (data.length) ? 'T' : 'F';
            //angular.element('#riTraceabilityModal').modal('hide');
            this.saveRiRecord().then( () => {
                this.unlockRecord(this.domain.lockedSn);
            });
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                //angular.element('#riTraceabilityModal').modal('hide');
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                //angular.element('#riTraceabilityModal').modal('hide');
            }
        });
    }

    saveRiRecord () {
        let params: RIIdentificationRecordDTO = lodash.cloneDeep(this.domain.modifiedRiIdentRec);
        params.riRecord.dateInsp = dateToFrmtDateDetailedWithoutAmPm(params.riRecord.dateInsp);
        params.riRecord.dateCreated =dateToFrmtDateDetailedWithoutAmPm(params.riRecord.dateCreated);
        if (params.riRecord.srcDateInserted && params.riRecord.srcDateInserted != null && params.riRecord.srcDateInserted != undefined) {
            params.riRecord.srcDateInserted = dateToFrmtDateDetailedWithoutAmPm(params.riRecord.srcDateInserted);
        }
        params.validationNotRequired = true;
        params.calculatedShelfLifeExpirationDate = dateToFrmtDateDetailedWithoutAmPm(params.calculatedShelfLifeExpirationDate);
        return firstValueFrom(this.receivingInspectionService.updateRiIdentificationRecord(params)).then(data => {
            if (data.message) {
                return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(result => false);
            } else {
                this.domain.modifiedRiIdentRec.riRecord.whoModified = lodash.cloneDeep(data.riRecord.whoModified);
                this.domain.modifiedRiIdentRec.riRecord.revision = lodash.cloneDeep(data.riRecord.revision);
                this.domain.modifiedRiIdentRec.riRecord.dateModified = lodash.cloneDeep(data.riRecord.dateModified);
                this.domain.riIdentRec = lodash.cloneDeep(this.domain.modifiedRiIdentRec); 
                return true;
            }
        });
    }

    updateLockStatus(lockSn, lockByOther?:any) {
        this.domain.lockedSn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.receivingInspectionService.updateRecordLockWithNewSession(params)).then(data => {
            if (data && data) {
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                   this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn);
                }
            }
        });
    }

    convertDateForRiTransactRecord(riTransactList) {
        if (!riTransactList || riTransactList.length == 0) {
            return riTransactList;
        }
        return riTransactList.map( (data) => {
            data.shelfLifeExpire = dateToFrmtDateDetailedWithoutAmPm(data.shelfLifeExpire);
            return data;
        });
    }

    getRiPwadmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.receivingInspectionService.getRiPwAdmin(params).subscribe(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
               this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.riPwadmin = data.riPwadmin;
            }
        });
    }

    handleFlowableCustomElementFromItemMaster(partNumber) {
        let params = {
            "partNumber":                  partNumber,
            "businessUnit":                this.userData.businessUnit,
            "fetchFlowableCustomElements": true
        };
        this.receivingInspectionService.getItemMaster(params).subscribe(data => {
            if (data.message) {
               this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.itemMaster && data.flowableCustomElements && data.flowableCustomElements.length > 0) {
                this.flowItemMasterCustomDataToRiRec(data.flowableCustomElements);
            }
        });
    }

    flowItemMasterCustomDataToRiRec(flowableCustomElementsData) {
        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, "G", true);
    }

    startStampClickEvent(e: Event, element: TipQaUiElement): void {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.receivingInspectionService.getCurrentDBTime().subscribe(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                    this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.domain.dispatchEvent('CUSTOM_DATE_TIME_MODIFIED');
            }
        }
    }

    clearSourceInspQueryCheckBox() {
        this.domain.queryCheckBoxData.waitingSourceInspection = false;
        this.domain.queryCheckBoxData.startedSourceInspection = false;
        this.domain.queryCheckBoxData.completedSourceInspection = false;
    }

    getUniqueTraceableElementList() {
        let list: ExtendedRiTransctDTO[] = this.domain.modifiedRiIdentRec.transactList ? lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList) : [];
        let traceableElementMap = new Map();
        list.forEach(item => {
            if (item.lotCode || item.heatCode || item.dateCode) {
                let key = this.getUniqueKeyOfTraceableElement(item);
                if (!traceableElementMap.has(key)) {
                    item.serialsAdded = [];
                    if (item.beginningSn) {
                        item.serialsAdded.push(item.beginningSn);
                    }
                    traceableElementMap.set(key, item);
                } else {
                    let mapItem = traceableElementMap.get(key);
                    item.qtySn += mapItem.qtySn;
                    item.serialsAdded = mapItem.serialsAdded;
                    if (item.beginningSn) {
                        item.serialsAdded.push(item.beginningSn);
                    }
                    traceableElementMap.set(key, item);
                }
            }
        });
        return traceableElementMap.values() ? [ ...traceableElementMap.values() ] : [];
    }

    getUniqueKeyOfTraceableElement(traceElement) {
        let lc = traceElement.lotCode ? traceElement.lotCode : '';
        let hc = traceElement.heatCode ? traceElement.heatCode : '';
        let dc = traceElement.dateCode ? traceElement.dateCode : '';
        return lc + '#' + hc + '#' + dc;
    }

    takeConfirmationToOpenTraceableElementSelectModal() {
        return this.tipSharedService.messageDialogBoxService
            .show(this.getVariMessage("THIS_INSPECTION_CURRENTLY_TRACEABLE_ELEMENT_CONTROLLED_DO_YOU_WISH_TO_CONTINUE"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(res => res == this.enums.MESSAGE_DIALOG_BOX.YES);
    }


    updateRiRecordLocally(transactList, hasSerial) {
        // Check if this is a source inspection
        const isSourceInspection = this.domain.currentSelectedRI?.inspOrigin === 'S';

        if (hasSerial) {
            // Always update isLotSerial based on current transaction list
            this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (transactList.length) ? 'T' : 'F';

            // Handle isSerialized differently for source vs regular inspections
            if (isSourceInspection) {
                // For source inspections: preserve original serialized state
                // Only set to 'T' if we have serials AND the original was serialized
                // Never set to 'F' for source inspections
                if (this.domain.currentSelectedRI.isSerialized === 'T') {
                    this.domain.modifiedRiIdentRec.riRecord.isSerialized = 'T';
                }
                // If original was 'F', allow it to be set to 'T' if serials are added
                else if (transactList.length > 0) {
                    this.domain.modifiedRiIdentRec.riRecord.isSerialized = 'T';
                }
                // If original was 'F' and no serials, keep it 'F' (don't change)
            } else {
                // For regular inspections: maintain dynamic behavior
                this.domain.modifiedRiIdentRec.riRecord.isSerialized = (transactList.length) ? 'T' : 'F';
            }
        } else {
            // Handle lot control (traceability)
            if (isSourceInspection) {
                // For source inspections: preserve original lot controlled state
                if (this.domain.currentSelectedRI.isLotControlled === 'T') {
                    this.domain.modifiedRiIdentRec.riRecord.isLotControlled = 'T';
                }
                // If original was 'F', allow it to be set to 'T' if traceability is added
                else if (transactList.length > 0) {
                    this.domain.modifiedRiIdentRec.riRecord.isLotControlled = 'T';
                }
                // If original was 'F' and no traceability, keep it 'F' (don't change)
            } else {
                // For regular inspections: maintain dynamic behavior
                this.domain.modifiedRiIdentRec.riRecord.isLotControlled = (transactList.length) ? 'T' : 'F';
            }
        }
    }

    showEditClosedCommentModalAndInitiateAndSaveChanges() {
        if(this.getInspStatus() == 'C') {
            this.domain.dispatchEvent('SHOW_EDIT_CLOSED_COMMENT_MODAL');
        }else if(this.domain.isInitiationStarted) {
            this.domain.dispatchEvent('START_RI_INITIATION');
        } else {
            this.saveChanges();
        }
    }


    saveChanges() {
        let Promises = [];
        let preventCancelChanges = false;
        // this.domain.isResultsTabEdited removed. Saves on this tab will be processed by the dipatched event regardless.
        // Removed in response to TASK 1951501
        if (this.domain.isIdentificationTabEdited) {
            let params: RIIdentificationRecordDTO = lodash.cloneDeep(this.domain.modifiedRiIdentRec);
            this.domain.suffixFocusId = '';
            this.saveFunction = this.saveChanges;
            params.riRecord.dateInsp = dateToFrmtDateDetailedWithoutAmPm(params.riRecord.dateInsp);
            params.riRecord.dateCreated = dateToFrmtDateDetailedWithoutAmPm(params.riRecord.dateCreated);
            params.riRecord.srcDateInserted =  dateToFrmtDateDetailedWithoutAmPm(params.riRecord.srcDateInserted);
            params.calculatedShelfLifeExpirationDate = dateToFrmtDateDetailedWithoutAmPm(params.calculatedShelfLifeExpirationDate);
            if(this.domain.editClosedComment) {
                params.editClosedComment = lodash.cloneDeep(this.domain.editClosedComment);
                this.domain.editClosedComment = "";
            }
            lodash.forEach(params.transactList, item => {
                item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
            });
            let promise = new Promise((resolve, reject) => {
                this.receivingInspectionService.updateRiIdentificationRecord(params).subscribe(data => {
                    if (data.message) {
                        this.performNextStep = this.saveChanges;
                        this.handleValidationErrors(data.message, true, true);
                        preventCancelChanges = true;
                        resolve([]);
                    } else {
                        let oldMemo = this.domain.riIdentRec.riRecord.resultText;
                        this.domain.riIdentRec = lodash.cloneDeep(this.domain.modifiedRiIdentRec);
                        this.domain.recordIsEdited = false;
                        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
                            this.unlockRecord(this.domain.currentSelectedRI.risn);
                        }
                        this.domain.clearIdentificationTab();
                        this.domain.clearResultsTab();
                        this.domain.riIdentRec.riRecord.resultText = oldMemo;
                        this.domain.dispatchEvent('RECEIVING_INSPECTION_IDENTIFICATION_SAVE_CUSTOM_ELEMENTS');
                        resolve([]);
                        // this.saveCustomElementsData().then(() => {

                        // });
                    }
                });
            });
            Promises.push(promise);
        } else if(this.domain.isResultsTabEdited) {
            let promise = new Promise((resolve, reject) => {
                this.saveCustomElementsData().then(() => {
                    resolve([]);
                });
            });
            Promises.push(promise);
        }
        console.log('ðŸ”§ [DEBUG] About to call Promise.all', {
            promisesCount: Promises.length,
            preventCancelChanges: preventCancelChanges,
            isInitiationCompleting: this.domain.isInitiationCompleting
        });
        Promise.all(Promises).then(results => {
            if (this.domain.checkEditStatusForAllTab() && !preventCancelChanges) {
                setTimeout(()=>{
                    this.domain.cancelChanges();
                }, 0);
            }

            // SURGICAL FIX: During initiation completion, always save criteria to enable auto-completion retry
            if (this.domain.isInitiationCompleting || !preventCancelChanges) {
                console.log('ðŸ”§ [Auto-Completion] Dispatching SAVE_RECEIVING_INSPECTION_CHANGES event');
                this.domain.dispatchEvent('SAVE_RECEIVING_INSPECTION_CHANGES');
            }
        });
    }

    // Validation part
    handleValidationErrors(message: string, isFromRiIdentificationSave?: boolean, lookUpValidation?: boolean) {
        let errors;
        let isJson = true;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            this.warningMessage = this.getVariMessage(message);
            this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.warningClickOk();
                if (this.perFormNextStepOnSkipLotCancel) {
                    this.perFormNextStepOnSkipLotCancel(true);
                    this.perFormNextStepOnSkipLotCancel = null;
                }
            });
        } else {
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataConfirmMsgs = [];
            this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let displayLabelID = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    this.validData = false;
                    this.domain.drawRedBorderRiIdent[key] = true;
                    ekey = errors[key][1];
                    str = this.getVariMessage(ekey);
                    displayLabelID = this.domain.displayLabelID[key] ?? key;
                    if (str) {
                        if (this.lang()[displayLabelID]) {
                            errorMsg += (str.replace("%1%", this.lang()[displayLabelID]) + '\n');
                        } else {
                            errorMsg += (str.replace("%1%", displayLabelID.split(', ').map(part => this.lang()[part]).join(', ')) + '\n');
                        }
                    } else {
                        errorMsg += `${ekey}\n`.replace("%1%", this.lang()[displayLabelID]);
                    }
                    if (this.domain.focusId == "") {
                        this.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    this.domain.savedDataConfirmMsgs.push(pair);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataConfirmMsgs = [];
                this.warningMessage = errorMsg;
                this.domain.isInitiationCompleting = this.domain.isInitiationCompleting ? false : this.domain.isInitiationCompleting;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.warningClickOk();
                    if (this.perFormNextStepOnSkipLotCancel) {
                        this.perFormNextStepOnSkipLotCancel(true);
                        this.perFormNextStepOnSkipLotCancel = null;
                    }
                });
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataConfirmMsgs && this.domain.savedDataConfirmMsgs.length > 0) {
                    if (lookUpValidation) {
                        this.showNextWarningMessageForLookUp();
                    } else {
                        this.showNextWarningMessage();
                    }
                } else {
                    this.perFormNextStepOnSkipLotCancel = null;
                }
            }
            if (!isFromRiIdentificationSave) {
                this.domain.dispatchEvent('RECEIVING_INSPECTION_INITIALIZE_LAYOUT');
            }
        }
    }

    showNextWarningMessageForLookUp() {
        if (this.domain.savedDataConfirmMsgs.length > 0) {
            this.domain.focusId = this.domain.savedDataConfirmMsgs[0][0];
            this.confirmMessage = "";
            let notFoundFieldLabels: string[] = [];
            this.domain.savedDataConfirmMsgs.forEach(field => {
                const key = field[0];
                const errorKey = field[1];
                if(errorKey === "YES_NO_VARIABLE") {
                    const displayLabelID = this.domain.displayLabelID[key] ?? key;
                    let label = this.generateMessageUsingMultipleKeys(displayLabelID);
                    notFoundFieldLabels.push(label);
                } else {
                    if(!isNullOrEmptyString(this.confirmMessage)) {
                        this.confirmMessage += "\n";
                    }
                    this.confirmMessage += this.getVariMessage(errorKey);
                }
            });
            if(!listNullOrEmpty(notFoundFieldLabels)) {
                if(!isNullOrEmptyString(this.confirmMessage)) {
                    this.confirmMessage += "\n";
                }
                this.confirmMessage += prepareSingularMessage(notFoundFieldLabels, this.lang());
            }
            if(!this.confirmMessage.includes(this.getVariMessage("DO_YOU_WISH_TO_CONTINUE"))) {
                this.confirmMessage += ("\n" + this.getVariMessage("DO_YOU_WISH_TO_CONTINUE"));
            }
            this.tipSharedService.messageDialogBoxService.show(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO, undefined, undefined, true).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (this.domain.modifiedRiIdentRec.userAcceptedWarnings) {
                        this.domain.savedDataConfirmMsgs.forEach(field => {
                            this.domain.modifiedRiIdentRec.userAcceptedWarnings.push(field[0]);
                        });
                    }
                    this.domain.savedDataConfirmMsgs = [];
                    this.showNextWarningMessageForLookUp();
                } else {
                    this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];
                    this.doFocus();
                }
            });
        } else {
            this.domain.focusId = "";
            if (this.performNextStep) {
                if (objectIsEmpty(this.domain.performNextStepParams)) {
                    this.domain.performNextStepParams = [];
                }
                this.performNextStep(...this.domain.performNextStepParams);
            } else if(this.domain.isInitiationCompleting) {
                this.domain.dispatchEvent('COMPLETE_RI_INITIATION');
            } else if(this.domain.isInitiationStarted) {
                // Fix: Dispatch UPDATE_IDENTIFICATION_FIELDS event after all validation warnings are accepted
                // This ensures program code, location code, and other fields are transferred to the identification tab
                // even when validation warnings were shown and accepted by the user
                this.domain.dispatchEvent("UPDATE_IDENTIFICATION_FIELDS");

                // BUGFIX: Save transact data (serials + traceability) before loading criteria when validation warnings are accepted
                // Background: The transactList contains serial numbers (beginningSn) AND traceability fields (dateCode, heatCode, lotCode)
                // Previously: When validation warnings existed, transact data was NOT saved - it remained in memory only
                // Impact: After criteria loading triggered RECEIVING_INSPECTION_RECORD_CHANGED event, transact data was lost
                // Solution: Save transact data to server BEFORE criteria loading, matching the no-warning flow behavior
                // Applies to: Both RI and SI, with serials and/or traceability data
                const serialList = this.domain.modifiedRiIdentRec?.transactList;
                const hasTransactData = serialList && serialList.length > 0;  // True for serials OR traceability OR both

                if (hasTransactData) {
                    // Clone and format transact list for server (same logic as RIInitiation.saveSerialNumbersWithErrorHandling)
                    this.transactList = lodash.cloneDeep(serialList);
                    let hasSerialNumber = this.transactList.filter(item => item.beginningSn).length > 0;

                    // Format dates for server
                    this.transactList.forEach(item => {
                        if (item.shelfLifeExpire != null) {
                            item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
                        }
                    });

                    // Save transact data with validation (same params as RIInitiation flow)
                    // Parameters: (hasSerialNumber, validateSerialNumber=true, showWarning=true)
                    // This method works for both RI and SI, and handles serials + traceability together
                    this.saveRITransactList(hasSerialNumber, true, true).then((res: any) => {
                        // Handle reinspection case
                        if (res.yes) {
                            this.reinspectRecord();
                        }

                        // Update the transact list with server response (includes server-generated IDs, etc.)
                        this.domain.modifiedRiIdentRec.transactList = res.transactList;
                        this.domain.initiationRecordsSavedLocally = false;

                        // Now load criteria with transact data safely persisted to database
                        this.checkSkipLotAndLoadCriteria();
                    }).catch((error) => {
                        // Save failed - log error but don't block criteria loading
                        console.log("❌ [Validation Warning Flow - LookUp] Transact data save failed:", error);
                        // Still try to load criteria even if transact save failed (graceful degradation)
                        this.checkSkipLotAndLoadCriteria();
                    });
                } else {
                    // No transact data to save, proceed directly to criteria loading
                    this.checkSkipLotAndLoadCriteria();
                }
            }
        }
    }

    showNextWarningMessage() {
        if (this.domain.savedDataConfirmMsgs.length) {
            let key = this.domain.savedDataConfirmMsgs[0][0];
            let ekey = this.domain.savedDataConfirmMsgs[0][1];
            let dkey = this.domain.displayLabelID[key] ? this.domain.displayLabelID[key] : key;
            let messageToReplace = this.generateMessageUsingMultipleKeys(dkey);
            this.domain.focusId = key;
            let createWarningMessage;
            if (this.lang()[ekey]) {
                createWarningMessage = this.lang()[ekey];
            } else {
                createWarningMessage = ekey ? ekey : 'undefined';
            }
            createWarningMessage = createWarningMessage.replace("%1%", messageToReplace);
            this.confirmMessage = createWarningMessage;
            this.tipSharedService.messageDialogBoxService.show(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    var self = this;
                    let index = this.domain.savedDataConfirmMsgs.findIndex(function (element) {
                        return element[0] == self.domain.focusId;
                    });

                    if (index > -1) {
                        this.domain.savedDataConfirmMsgs.splice(index, 1);
                        if (this.domain.modifiedRiIdentRec.userAcceptedWarnings) {
                            this.domain.modifiedRiIdentRec.userAcceptedWarnings.push(this.domain.focusId);
                        }
                    }
                    this.showNextWarningMessage();
                } else {
                    this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];
                    this.doFocus();
                    if (this.perFormNextStepOnSkipLotCancel) {
                        this.perFormNextStepOnSkipLotCancel(true);
                        this.perFormNextStepOnSkipLotCancel = null;
                    }
                }
            });
        } else {
            this.perFormNextStepOnSkipLotCancel = null;
            this.domain.focusId = "";
            if (this.performNextStep) {
                if (objectIsEmpty(this.domain.performNextStepParams)) {
                    this.domain.performNextStepParams = [];
                }
                this.performNextStep(...this.domain.performNextStepParams);
            } else if(this.domain.isInitiationCompleting) {
                this.domain.dispatchEvent('COMPLETE_RI_INITIATION');
            } else if(this.domain.isInitiationStarted) {
                // Fix: Dispatch UPDATE_IDENTIFICATION_FIELDS event after all validation warnings are accepted
                // This ensures program code, location code, and other fields are transferred to the identification tab
                // even when validation warnings were shown and accepted by the user
                this.domain.dispatchEvent("UPDATE_IDENTIFICATION_FIELDS");

                // BUGFIX: Save transact data (serials + traceability) before loading criteria when validation warnings are accepted
                // Background: The transactList contains serial numbers (beginningSn) AND traceability fields (dateCode, heatCode, lotCode)
                // Previously: When validation warnings existed, transact data was NOT saved - it remained in memory only
                // Impact: After criteria loading triggered RECEIVING_INSPECTION_RECORD_CHANGED event, transact data was lost
                // Solution: Save transact data to server BEFORE criteria loading, matching the no-warning flow behavior
                // Applies to: Both RI and SI, with serials and/or traceability data
                const serialList = this.domain.modifiedRiIdentRec?.transactList;
                const hasTransactData = serialList && serialList.length > 0;  // True for serials OR traceability OR both

                if (hasTransactData) {
                    // Clone and format transact list for server (same logic as RIInitiation.saveSerialNumbersWithErrorHandling)
                    this.transactList = lodash.cloneDeep(serialList);
                    let hasSerialNumber = this.transactList.filter(item => item.beginningSn).length > 0;

                    // Format dates for server
                    this.transactList.forEach(item => {
                        if (item.shelfLifeExpire != null) {
                            item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
                        }
                    });

                    // Save transact data with validation (same params as RIInitiation flow)
                    // Parameters: (hasSerialNumber, validateSerialNumber=true, showWarning=true)
                    // This method works for both RI and SI, and handles serials + traceability together
                    this.saveRITransactList(hasSerialNumber, true, true).then((res: any) => {
                        // Handle reinspection case
                        if (res.yes) {
                            this.reinspectRecord();
                        }

                        // Update the transact list with server response (includes server-generated IDs, etc.)
                        this.domain.modifiedRiIdentRec.transactList = res.transactList;
                        this.domain.initiationRecordsSavedLocally = false;

                        // Now load criteria with transact data safely persisted to database
                        this.checkSkipLotAndLoadCriteria();
                    }).catch((error) => {
                        // Save failed - log error but don't block criteria loading
                        console.log("❌ [Validation Warning Flow] Transact data save failed:", error);
                        // Still try to load criteria even if transact save failed (graceful degradation)
                        this.checkSkipLotAndLoadCriteria();
                    });
                } else {
                    // No transact data to save, proceed directly to criteria loading
                    this.checkSkipLotAndLoadCriteria();
                }
            }
        }
    }

    riAssocaitedSubTierSuppliersCLickOk() {
        this.riSubTierAssociationsToSave =  [];
        if ( !this.domain.saveRiSubTiersFromInitiation ) {
            return new Promise((resolve, reject) => {
                resolve([]);
            });
        }

        return this.validateAssociatedSubTierSuppliers().then(response => {
            if (response) {
                for (let i = 0; i < this.domain.currentSelectedAssociatedSubTierSuppliers.length; i++) {
                    let associatedSubTier: any = {};
                    associatedSubTier.riRecordPk = this.domain.currentSelectedRI.riRecordPk;
                    associatedSubTier.businessUnit = this.userData.businessUnit;
                    associatedSubTier.subTierName = this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierName;
                    associatedSubTier.subTierNumber = this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierNumber;
                    this.riSubTierAssociationsToSave.push(associatedSubTier);
                }
            }
        });
    }

    warningClickOk() {
        this.doFocus();
    }

    hasRelLocationCodeWithFactoryCode(factoryCode: string, location: string){
        return new Promise((resolve, reject) => {
            let self = this;
            if(self.domain.riSetup?.useLocationFactoryRel=='T'){
                if(!isNullOrEmptyString(factoryCode) && !isNullOrEmptyString(location)){
                    let params: LocationCodeListRequestDTO = {
                        locateCode:     location,
                        appliesToRi:    'T',
                        businessUnit:   self.userData.businessUnit,
                        queryLbu:       false,
                    }
                    return firstValueFrom(self.receivingInspectionService.getLocationFactoryRelList(params)).then(data => {
                        if (data.message) {
                            let warningMessage = self.getVariMessage(data.message);
                            self.tipSharedService.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                            reject(false);
                        } else {
                            let relations: LocationFactoryRelDTO[] = data.locationFactoryRelList;
                            let isMatchFound = relations.some(relation => relation.factoryCode == factoryCode);
                            if(!isMatchFound){
                                resolve(false);
                            } else {
                                resolve(true);
                            }
                        }
                    });
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }

        });
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        if (this.domain.modifiedRiIdentRec.riRecord
            && this.domain.modifiedRiIdentRec.riRecord.risn
            && this.domain.lockedSn != this.domain.modifiedRiIdentRec.riRecord.risn) {
            this.lockRiRecord(this.domain.modifiedRiIdentRec.riRecord.risn);
        }
        this.valueChanged();
    }

    isEditAllowedBasedOnInspectionOrigin(): boolean {
        if(this.domain.currentSelectedRI && this.domain.currentSelectedRI.inspOrigin === 'S') {
            return this.domain.riPwadmin.allowUserToEditSrcInsp === 'T';
        }

        return true;
    }

    isMeasurementPass(measure: number, specMin: number, specMax: number, target: number, toleranceType: string) {
        let measurementPass = true;
        if (toleranceType == null) toleranceType = "T"; //JPC - Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
        switch (toleranceType.toUpperCase()) {
            case "B":
            case "U":
            case "M": // Strict
                measurementPass = ((specMin <= measure) && (measure <= specMax)); // || (measure == target);
                break;
            case "N": //Min only
                measurementPass = (measure >= specMin); // || (measure == target);
                break;
            case "X": //Max only
                measurementPass = (measure <= specMax); // || (measure == target);
                break;
            case "T":
            case "D":
                measurementPass = true;
                break;
            default:
                $log.warn("Unknown Tolernace type when evaluating new measurement.");
        }
        return measurementPass;
    }

    async loadCriteriaBeforeInitiation(): Promise<void> {
        if (this.domain.initiationData.faiIncomplete == 'T') {
            const choice = await this.showMessageBox('FAI_ON_FILE', this.enums.MESSAGE_DIALOG_BOX.YESNO);
            if (choice == this.enums.MESSAGE_DIALOG_BOX.NO) {
                this.domain.initiationData.faiIncomplete = 'F';
            }
        }
        this.domain.dispatchEvent("LOAD_CRITERIA_BEFORE_INITIATE");
    }

    openInitiationModal() {
        if(!this.isInitiatingRI) {
            return;
        }
        this.lockRiRecord(this.domain.currentSelectedRI.risn).then(lockRecordResult => {
            if (this.domain.lockedSn == this.domain.currentSelectedRI.risn && !this.domain.lockedByOther) {
                if (this.tipSharedService.stateInfoService.getCurrentState().includes('receivinginspectionlist')) {
                    let params: RIIdentificationRequestDTO = {};
                    params.risn = this.domain.currentSelectedRI.risn;
                    params.businessUnit = this.userData.businessUnit;
                    this.receivingInspectionService.getRIIdent(params).subscribe(identificationData => {
                        if (identificationData.message) {
                            this.warningMessage = this.getVariMessage(identificationData.message);
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            let riRecord = identificationData.riRecord;
                            riRecord.dateInsp = riRecord.dateInsp ? riRecord.dateInsp : null;
                            riRecord.dateCreated = riRecord.dateCreated ? riRecord.dateCreated : null;
                            this.domain.riIdentRec = identificationData;
                            if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                                // this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                            }
                            this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
                        }
                    });
                }
                this.domain.riAssociatedSubTierSuppliersGridData.set([]);
                this.domain.initiationRecordsSavedLocally = true;
                this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];

                this.domain.riInitiationModal.loadComponent().then((element)=>{
                    element.openRIInitiationModal();
                })
            } else if (objectIsEmpty(lockRecordResult) || (lockRecordResult.isLocked && lockRecordResult.lockedBy != this.userData.loginId)) {
                this.tipSharedService.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    override hasUnsavedChanges(): boolean {
        $log.info("RI hasUnsavedChanges called - recordIsEdited:", this.domain.recordIsEdited, "isIdentificationTabEdited:", this.domain.isIdentificationTabEdited, "isResultsTabEdited:", this.domain.isResultsTabEdited);
        // Check if user is currently creating or updating a RI record
        if (this.domain.recordIsEdited || this.domain.isIdentificationTabEdited || this.domain.isResultsTabEdited) {
            $log.info("RI has unsaved changes - creating/updating flag is true");
            return true;
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking RI records on confirmed exit");
        // Unlock the current record if it exists and is locked in current session
        if (this.domain.lockedSn && this.domain.lockedSn > 0) {
            this.unlockRecord(this.domain.lockedSn, true);
        }
    }

    checkAndShowSkipLotModal(): Promise<SkipLotModalResultType> {
        if (this.domain.riSetup.skipactive == "T" && this.domain.modifiedRiIdentRec.riRecord.inspOrigin == "R"
            && this.domain.skipMaster && this.domain.skipMaster.useAsSkipLot == "T") {
            let qlotReq = (this.domain.skipMaster.qualLotsReq ? this.domain.skipMaster.qualLotsReq : 0);
            let qlotComplete = (this.domain.skipMaster.qualLotsCompl ? this.domain.skipMaster.qualLotsCompl : 0);
            let lotsSkipped = (this.domain.skipMaster.lotsSkipped ? this.domain.skipMaster.lotsSkipped : 0);
            let skipLots = (this.domain.skipMaster.skipFrequency ? this.domain.skipMaster.skipFrequency : 0);
            let dateInspected = this.domain.skipMaster.lastInspection ? this.domain.skipMaster.lastInspection : null;
            let currentDate = new Date();
            let differenceInTime = dateInspected ? (currentDate.getTime() - new Date(dateInspected).getTime()) : 0;
            let differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24));
            let overrideDays = this.domain.skipMaster.overrideDays ? this.domain.skipMaster.overrideDays : 0;

            if (qlotComplete >= qlotReq && lotsSkipped < skipLots && (dateInspected == null || overrideDays == null || overrideDays == 0 || differenceInDays <= overrideDays)) {
                return this.hideRiInitiationModal().then(() => {
                    return new Promise<SkipLotModalResultType>((resolve) => {
                        this.domain.skipLotModalResolve = resolve;
                        this.openSkipLotModal();
                    });
                });
            }
        }
        return Promise.resolve({ action: 'none' });
    }

    openSkipLotModal(): Promise<void> {
        this.domain.findFormLoaded.riskiplotmodal = true;
        return this.domain.riSkipLotModal.loadComponent().then(element => {
            element.openRISkipLotModal();
        });
    }

    hideRiInitiationModal(): Promise<void> {
        this.domain.initiationRecordsSavedLocally = false;
        return this.domain.riInitiationModal.loadComponent().then((element) => {
            element.hideModal();
        });
    }

    checkSkipLotAndLoadCriteria(): void {
        this.checkAndShowSkipLotModal().then((result) => {
            if (result.action === 'none' || result.action === 'continue') {
                return this.loadCriteriaBeforeInitiation();
            }
        }).catch(() => {
            console.log("[Initiation] Criteria loading failed");
        });
    }
}



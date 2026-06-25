import lodash from "lodash";
import $log from 'hlog'
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { isNullOrEmpty, isNullOrUndefined, isNullOrUndefinedOrOnlySpaces, isNullOrEmptyString } from "src/sm_client/app/utils/objectUtils";
import { generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import BaseComponentController, { AttachmentModuleName } from "../baseComponent.controller";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { ElementSpecificDataDTO } from "src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model";
import { firstValueFrom } from "../../utils/observableUtils";
import { map } from "rxjs/operators";
import { TipZoomMemoFormComponent } from "../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { CaData, CorrectiveActionDomain, ExtendedCaRecord } from "./correctiveAction.domain";
import { CorrectiveActionService } from "./correctiveAction.service";
import { CAListResultDTO } from "src/sm_client/app/common/dataservice/dto/cAListResultDTO.model";
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { CustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/customElementDataDTO.model";
import { CaCustomData } from "src/sm_client/app/common/dataservice/domain/caCustomData.model";
import { CaTypeDomain } from "./caAdministration/caModuleSetup/caType/caType.domain";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { CaTypeHist } from "../../common/dataservice/domain/caTypeHist.model";
import { TipUiSortableOptions } from "../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { CustomElementDTO } from "../../common/dataservice/dto/customElementDTO.model";
import { Correct } from "../../common/dataservice/domain/correct.model";
import { CustomElementGetRequestDTO } from "../../common/dataservice/dto/customElementGetRequestDTO.model";
import { InfoDrilldownRequestDTO } from "../../common/dataservice/dto/infoDrilldownRequestDTO.model";
import { WorkShiftListRequestDTO } from "../../common/dataservice/dto/workShiftListRequestDTO.model";
import { WorkShiftListResponseDTO } from "../../common/dataservice/dto/workShiftListResponseDTO.model";
import { GridComponent, gridDoubleClick } from "../tipBasicComponents/grid/grid.component";
import { TipGridColumn, TipGridConfig } from "../tipBasicComponents/grid/grid.types";
import { CaType } from "../../common/dataservice/domain/caType.model";
import { GridHelper } from "../tipBasicComponents/grid/gridHelper.util";
import { hideModal } from "../../utils/htmlComponentUtils";
import { tfToBoolean } from "../../utils/tipUtils";
import { listNullOrEmpty } from "../../utils/listUtils";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { CalineD } from "src/sm_client/app/common/dataservice/domain/calineD.model";
import { CalineCaCo } from "src/sm_client/app/common/dataservice/domain/calineCaCo.model";
import { CalineCls } from "src/sm_client/app/common/dataservice/domain/calineCls.model";
import { GProcessCodes } from "src/sm_client/app/common/dataservice/domain/gProcessCodes.model";
import { GDefectLocation } from "src/sm_client/app/common/dataservice/domain/gDefectLocation.model";
import { GCategory } from "src/sm_client/app/common/dataservice/domain/gCategory.model";
import { AcIds } from "src/sm_client/app/common/dataservice/domain/acIds.model";
import { ReassignFindFormReassignEvent, ReassigneeFindFormComponent, SupplierRestrictOptions } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { GCauseCodes } from "src/sm_client/app/common/dataservice/domain/gCauseCodes.model";
import { GCaCode } from "src/sm_client/app/common/dataservice/domain/gCaCode.model";
import { CaHumanFactorCategory } from "src/sm_client/app/common/dataservice/domain/caHumanFactorCategory.model";
import { uiLayoutUtils } from "../../utils/uiLayoutUtils";
import { CaPwadmin } from "../../common/dataservice/domain/caPwadmin.model";
import { CaTaskPlanDTO } from "../../common/dataservice/dto/caTaskPlanDTO.model";
import { BaseRequestDTO } from "../../common/dataservice/dto/baseRequestDTO.model";
import { PopupAdditionalParamsType } from "../tipBasicComponents/tip-popup/tip-popup.component";
import { MESSAGE_DIALOG_BOX, TIP_POPUP_CODE_TYPES, TIP_POPUP_IDS } from "../common/enums-angular";


export type CaLineAny = CalineD & CalineCaCo & CalineCls;

export type CaLineItem = CalineD & CalineCaCo & CalineCls & {
    caProcessCode?: GProcessCodes[];
    caLocationCode?: GDefectLocation[];
    caCategoryCode?: GCategory[];
    causeCodeList?: GCauseCodes[];
    correctCodeList?: GCaCode[];
    riskAssessmentList?: any[];
    subtierSupplierList?: string[];
    humanFactorCategoryList?: CaHumanFactorCategory[];
    riskInitiated?: boolean;
    discrepModuleType?: string;
    closureComments?: string;
    closureCommentsEdited?: boolean;
    clsAttachmentGrp?: number;
    caShowCaDesc?: string;
    correctCodeDescription?: string;
    effectVerifiedBy?: string;
};

export interface CaTaskPlanExtended extends CaTaskPlanDTO {
    inspectCompleteBool?: boolean;
    taskCompleteBool?: boolean;
    isEditable?: boolean;
    taskCompleteIsEditable?: boolean;
    inspectCompleteIsEditable?: boolean;
    isTaskCompleting?: boolean;
    isTaskReopening?: boolean;
    isExpanded?: boolean;
    isDateExtendedUpdated?: boolean;
}

export class CorrectiveActionCommonController extends BaseComponentController {
    focusId = signal<string>('');
    caRecord = signal<ExtendedCaRecord>(null);
    caType: CaTypeHist;
    caLineItem = signal<CaLineItem>(null);
    caData = signal<CaData>({});
    caDataCopy = signal<CaData>({});
    // Signal to trigger UI refresh - toggle boolean to notify tip-qa-ui components to refresh their dataSource
    refreshDataSource = signal<number>(0);
    caPwadmin: CaPwadmin;
    isFromCaUIConfig = signal<boolean>(false);
    lookUpUIElementById = signal<Map<TipQaUiElementId, TipQaUiElement>>(new Map());
    hasCustomElement = signal<boolean>(false);
    isCustomElementUpdated = signal<boolean>(false);
    customElementData: any;
    goingToStateWithoutSaving: string;
    zoomMemoForm = signal<TipZoomMemoFormComponent>(null);
    zoomElement: TipQaUiElement;
    customDataDivArray: any[];
    popupView = signal<TipQaUiElement[]>([]);
    isStatusViewOnly: boolean;
    saveCustomDataFromOtherModule: boolean;
    caTypeDomain: CaTypeDomain;
    adminDrawerView = signal<TipQaUiElement[]>([]);
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    receiving: boolean;
    updating: boolean;
    originalAdminDrawerView = signal<TipQaUiElement[]>([]);
    caTypeSelect: CaType;
    caTypeListConfigGenericName: string;
    caTypeListGridContainer: string;
	caTypeListGridConfig: TipGridConfig<CaType>;
	caTypeListGridData = signal<CaType[]>([]);
	caTypeListGridHelper: GridHelper;
    customElementDataByLetter: Map<string, any>;
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    validData = signal<boolean>(false);
    loginIdContainer: string;
    loginIdGridData = signal<AcIds[]>([]);
    loginIdGridConfig: TipGridConfig<AcIds>;
    assignToTemp: any;
    internalUser: boolean;
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: SupplierRestrictOptions,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    fiveWhyPopUpTitle: string;
    moduleName: string;
    recordLockIsProcessing: boolean = false;

    constructor(public name: string, public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public correctiveActionService: CorrectiveActionService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        this.domain.userHasEditAccess.set(lodash.get(this, 'userData.menuAccessMap.CAtsDiscrepancy336.accessType') == 'E');
    }

    onInit(): void {
        super.onInit();
        this.moduleName = "CA";
        this.domain.allAttachmentBarComponents = [];
        this.setCaTypeAllowEdit();
    }

    // makeScreenViewOnly() {
    //     this.resetEditFlags();
    //     this.domain.setIsApqRecordViewOnly(true);
    //     this.domain.dispatchEvent("MAKE_SCREEN_VIEW_ONLY");
    // }

    setScreenViewOnly(value: boolean) {
        // this is a placeholder, this child class should implement this
    }

    setCurrentRecord(record?: CAListResultDTO, processingToNextState?: boolean): Promise<boolean> {
        this.domain.setHeaderInfo( record );
        if (record != this.domain.getCaData()?.caResults) {
            if (this.domain.getCaData()?.caResults?.casn) {
                this.unlockCa(this.domain.getCaData().caResults.casn, false, false );
            }
        }
        this.domain.setCaRecord({});
        this.domain.setCaType({});
        return new Promise((resolve, reject) => {
            this.getCaData(record).then(data => {
                if (data?.caResults && (!data.message || data.messageType === 'INFO')) {
                    this.updateDomainData(data);
                    if(!this.domain.allowPreviousModule){
                        this.domain.clearPreviousStateData();
                    }
                    /*
                    * If the record is being processed no need to fire "CA_RECORD_CANGED" event as the
                    * logic of this event will be handled regularly when the next state component loads.
                    */
                    if(!processingToNextState) {
                        this.domain.dispatchEvent('CA_RECORD_CHANGED');
                    }
                    this.setCaTypeAllowEdit();
                    resolve(true);
                } else {
                    resolve(false);
                }
            });
        });
    }

    getCaData(record?: CAListResultDTO) {
        let userData = this.angularDataService.getUser().getUserData();
        let request = {
            "supplierNumber": userData.restrictSupplier,
            "siteCode": record?.siteCode,
            "businessUnit": userData.businessUnit,
            "casn": record?.casn,
            "typeRev": record?.typeRev,
            "caType": record?.caType,
            "loginId": userData.loginId,
            "isCaViewOnly": record?.isCaViewOnly
        };
        return firstValueFrom(this.correctiveActionService.getCaRecord(request));
    }

    updateDomainData(caData) {
        this.formatDatesUX(caData.caResults);
        // this.domain.setDomainData( data, scope );
        this.domain.setCaData(caData);
        // Initialize data copy in domain so all controller instances share it
        this.domain.setCaDataCopy(lodash.cloneDeep(this.domain.getCaData()));
        this.domain.setHeaderInfo(caData.caResults);
    }

    getUserHasEditAccess ( thisScope, normalTab ) {
        return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType == 'E' );
    }

    getUserCanViewPage ( thisScope, normalTab ) {
        return ( !thisScope.objectIsEmpty( normalTab ) && normalTab.accessType != 'N' );
    }

    setCaTypeAllowEdit() {
        this.domain.relatedCaTypeAllowsEdit.set(this.getCaTypeAllowEdit());
    }

    getCaTypeAllowEdit() {
        return (!this.domain.getCaRecord() || !this.domain.getCaRecord()?.caType
            || this.userData.allowDenyMap.CATypesEdit.includes(this.domain.getCaRecord()?.caType));
    }

    showWarningMessage(msgKey: string) {
        return this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showMessageBox(message: string, option) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    formatDatesUX(caRecord) {
        if (caRecord) {
            caRecord.caActionBy = caRecord.caActionBy ? frmtDateToDate(caRecord.caActionBy) : null;
            caRecord.caDateCreat = caRecord.caDateCreat ? frmtDateToDate(caRecord.caDateCreat) : null;
            caRecord.caDateEff = caRecord.caDateEff ? frmtDateToDate(caRecord.caDateEff) : null;
            caRecord.caDateReq = caRecord.caDateReq ? frmtDateToDate(caRecord.caDateReq) : null;
            caRecord.caDAnswer = caRecord.caDAnswer ? frmtDateToDate(caRecord.caDAnswer) : null;
            caRecord.caEffectivity = caRecord.caEffectivity ? frmtDateToDate(caRecord.caEffectivity) : null;
            caRecord.caExtension = caRecord.caExtension ? frmtDateToDate(caRecord.caExtension) : null;
            caRecord.caFlwActionDue = caRecord.caFlwActionDue ? frmtDateToDate(caRecord.caFlwActionDue) : null;
            caRecord.caFlwDate = caRecord.caFlwDate ? frmtDateToDate(caRecord.caFlwDate) : null;
            caRecord.customerDueDate = caRecord.customerDueDate ? frmtDateToDate(caRecord.customerDueDate) : null;
            caRecord.dateEffectVerified = caRecord.dateEffectVerified ? frmtDateToDate(caRecord.dateEffectVerified) : null;
            caRecord.dateIdentified = caRecord.dateIdentified ? frmtDateToDate(caRecord.dateIdentified) : null;
            caRecord.dateModified = caRecord.dateModified ? frmtDateToDate(caRecord.dateModified) : null;
            caRecord.datePcaVerified = caRecord.datePcaVerified ? frmtDateToDate(caRecord.datePcaVerified) : null;
            caRecord.dateResponseReceived = caRecord.dateResponseReceived ? frmtDateToDate(caRecord.dateResponseReceived) : null;
            caRecord.dateSubmitToCust = caRecord.dateSubmitToCust ? frmtDateToDate(caRecord.dateSubmitToCust) : null;
            caRecord.flwDateModified = caRecord.flwDateModified ? frmtDateToDate(caRecord.flwDateModified) : null;
            caRecord.dateEffectivenessDue = caRecord.dateEffectivenessDue ? frmtDateToDate(caRecord.dateEffectivenessDue) : null;
        }
    }

    formatDatesDB(caRecord) {
        if (caRecord) {
            caRecord.caActionBy = caRecord.caActionBy ? dateToFrmtDate(caRecord.caActionBy) : null;
            caRecord.caDateCreat = caRecord.caDateCreat ? dateToFrmtDateDetailedWithoutAmPm(caRecord.caDateCreat) : null;
            caRecord.caDateEff = caRecord.caDateEff ? dateToFrmtDate(caRecord.caDateEff) : null;
            caRecord.caDateReq = caRecord.caDateReq ? dateToFrmtDate(caRecord.caDateReq) : null;
            caRecord.caDAnswer = caRecord.caDAnswer ? dateToFrmtDate(caRecord.caDAnswer) : null;
            caRecord.caEffectivity = caRecord.caEffectivity ? dateToFrmtDate(caRecord.caEffectivity) : null;
            caRecord.caExtension = caRecord.caExtension ? dateToFrmtDate(caRecord.caExtension) : null;
            caRecord.caFlwActionDue = caRecord.caFlwActionDue ? dateToFrmtDate(caRecord.caFlwActionDue) : null;
            caRecord.caFlwDate = caRecord.caFlwDate ? dateToFrmtDate(caRecord.caFlwDate) : null;
            caRecord.customerDueDate = caRecord.customerDueDate ? dateToFrmtDate(caRecord.customerDueDate) : null;
            caRecord.dateEffectVerified = caRecord.dateEffectVerified ? dateToFrmtDate(caRecord.dateEffectVerified) : null;
            caRecord.dateIdentified = caRecord.dateIdentified ? dateToFrmtDate(caRecord.dateIdentified) : null;
            caRecord.dateModified = caRecord.dateModified ? dateToFrmtDateDetailedWithoutAmPm(caRecord.dateModified) : null;
            caRecord.datePcaVerified = caRecord.datePcaVerified ? dateToFrmtDate(caRecord.datePcaVerified) : null;
            caRecord.dateResponseReceived = caRecord.dateResponseReceived ? dateToFrmtDate(caRecord.dateResponseReceived) : null;
            caRecord.dateSubmitToCust = caRecord.dateSubmitToCust ? dateToFrmtDate(caRecord.dateSubmitToCust) : null;
            caRecord.flwDateModified = caRecord.flwDateModified ? dateToFrmtDateDetailedWithoutAmPm(caRecord.flwDateModified) : null;
            caRecord.nextEscDate = caRecord.nextEscDate ? dateToFrmtDate(caRecord.nextEscDate) : null;
            caRecord.dateEffectivenessDue = caRecord.dateEffectivenessDue ? dateToFrmtDate(caRecord.dateEffectivenessDue) : null;
        }
    }

    saveAndCleanup(request: any, cleanup: boolean): void {
        this.caDataWasSaved()
        this.tipSharedService.angularDataService.saveAndCleanupCa(request, cleanup);
    }

    caDataWasSaved() {
        this.resetEditFlags();
        if (this.domain.getCaData()?.caResults?.casn) {
            this.unlockCa(this.domain.getCaData().caResults.casn);
        }
        this.domain.setCaDataCopy(lodash.cloneDeep(this.domain.getCaData()));
    }

    /**Load custom element in screen */
    loadCustomElements(isFieldsReadOnly: boolean = false): Promise<void>  {
        if (this.domain.getCaType()) {
            let params: CustomElementGetRequestDTO = {
                "moduleFk": this.domain.getCaType()?.caTypePk,
                "moduleRev": this.domain.getCaType()?.typeRev,
                "moduleSn": this.domain.getCaRecord() ? this.domain.getCaRecord()?.casn : 0,
                "businessUnit": this.domain.getCaRecord() ? this.domain.getCaRecord()?.businessUnit : this.userData.businessUnit,
                "moduleName": "CA",
                "screenName": this.name
            };
            // this.customDataCaptureView = [];
            this.customElementData = {};
            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                return firstValueFrom(this.correctiveActionService.getAllCustomElements(params)).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                        this.showWarningMessage(this.warningMessage);
                    } else {
                        this.customDataDivArray = [];
                        if (data.elements && data.elements.length > 0) {
                            this.hasCustomElement.set(true);
                            this.isCustomElementUpdated.set(false);
                            for (let i = 0; i < data.elements.length; i++) {
                                data.elements[i].isCustomElement = true;
                                let newElement = this.prepareElementToDisplay(data.elements[i], isFieldsReadOnly);
                            if (newElement.carryForwardData) {
                                this.popupView.update(v => [...(v || []), newElement]);
                            } else {
                                this.adminDrawerView.update(view => [...view, newElement]);
                            }
                            this.customDataDivArray.push(newElement.id);
                            }
                        }
                    }
                });
            }
        }
    }

    getCaTypeListGrid(container: string, gridComponent: GridComponent, gridHelper: GridHelper): TipGridConfig<CaType> {
        let gridConfig = GridComponent.getGridDefaultConfig(container);
        gridConfig.columns = this.correctiveActionService.getCaTypeListGridColumns( this.lang() );
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = e.component;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (this.caTypeListGridData() && this.caTypeListGridData().length > 0) {
                    e.component.selectRowsByIndexes( [0]);
                    // this.caTypeSelect = this.caTypeListGridData()[0];
                }
            // this.caType = e.component.getSelectedRowsData(0)[0];
            // if(this.caType){
            //     this.getCA(this.caType);
            // }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.caTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick( e ) ) {
                    this.caTypeSelectOKClick(gridComponent);
                }
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onKeyDown', e.event.key );
            switch ( e.event.key ) {
                case "Enter":
                    e.handled = true;
                    this.caTypeSelectOKClick(gridComponent);
                    break;
                case "Escape":
                    e.handled = true;
					hideModal('#CaTypeSelect');
                    break;
            }
        };
        gridConfig.stateStoring = gridHelper.initGridStateStoring();
        gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    caTypeSelectOKClick (gridComponent: GridComponent): void {
        $log.info( 'Submit CA type' );
        // let dataGrid = gridComponent.getGridInstance();
        // let selectedRows = dataGrid.getSelectedRowsData( 0 );
        let selectedRows: any = [];
        selectedRows.push(this.caTypeSelect);
        let newCaRecord: ExtendedCaRecord = {
            "revision":     1,
            "caStatus":     'NA',
            "whoModified":  'NA',
            "caWhoResp":    this.userData.loginId,
            "caDeptResp":   this.userData.deptResp,
            "caSupplier":   this.userData.restrictSupplier,
            "siteCode":     this.userData.restrictSupplierSite,
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  '',
            "canumber":     selectedRows[0] ? selectedRows[0].type + '-NEW' : 'CA-NEW'
        };
        this.domain.setHeaderInfo( newCaRecord );
		hideModal('#CaTypeSelect');

        if ( selectedRows.length > 0 ) {
            let caType = selectedRows[0];

            let params = {
                "casn":         0,
                "caType":       caType.type,
                "typeRev":      caType.typeRev,
                "isCaViewOnly": true,
                "siteCode":     ""
            };

            this.getCaData( params )
                .then( data => {
                    if ( !data?.message || data.messageType === 'INFO' ) {
                        this.domain.clearDomainData();
                        this.domain.setCaData( {} );
                        newCaRecord.caDateReq = dateToFrmtDate(data?.caDateReq);
                        this.domain.setCaRecord( newCaRecord );
                        this.domain.setIsCaCreating( true );
                        this.domain.setIsCaUpdating( false );
                        this.domain.setCaType( caType );
                        this.domain.clearPreviousStateData();
                        this.navigateToIdentificationCreate();
                    } else if (data?.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.domain.setIsCaCreating(false);
                            this.domain.setIsCaUpdating(false);
                            this.navigate(['/app/correctiveaction/calist'], {});
                        });
                    }
                } );
        }
    }

    /**Get custom element data from DB */
    loadCustomElementsData(caLetter?: string): Promise<void> {
        let elementIdList = [];
        if (this.lookUpUIElementById()) {
            for (var value of this.lookUpUIElementById().values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId as number);
                }
            }
        }

        if (this.domain.getCaRecord() && this.domain.getCaRecord()?.casn && elementIdList.length > 0) {
            let params = {
                "elementId": elementIdList,
                "casn": this.domain.getCaRecord()?.casn,
                "screenName": this.name,
                "caLetter": caLetter,
                "businessUnit": this.domain.getCaRecord()?.businessUnit
            };
            /** Clear the custom data element values before loading them from DB and setting them. */
            this.clearCustomDataElementValues(elementIdList);
            return firstValueFrom(this.correctiveActionService.getSavedCustomElementDataForCa(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.showWarningMessage(this.warningMessage);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData, false, caLetter);
                    }
                }
                this.refreshDataSource.update(v => v + 1);
            });
        } else {
            //if we have an CA record and an elementIdList without an casn, we are creating a record
            //Call clearCustomDataElementValues to populate the custom data elements with their default values.
            if (this.domain.getCaRecord() && elementIdList.length > 0) {
                this.clearCustomDataElementValues(elementIdList);
            }
        }
    }

    /** Clears the values for custom data elements */
    clearCustomDataElementValues(elementIdList?: any, shouldClearAllCsutomElements?: boolean) {
        elementIdList = [];
        if (this.lookUpUIElementById()) {
            for (var value of this.lookUpUIElementById().values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId as number);
                }
            }
        }

        for (let i = 0; i < elementIdList.length; i++) {
            if(this.lookUpUIElementById()) {
                this.lookUpUIElementById().forEach((value: TipQaUiElement, key: TipQaUiElementId) => {
                    if (elementIdList[i] == this.lookUpUIElementById().get(key).elementId) {
                        switch (this.lookUpUIElementById().get(key).elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                                this.customElementData[elementIdList[i]] = '';
                                break;
                            case 'radiogroup':
                                this.customElementData[elementIdList[i]] = this.lookUpUIElementById().get(key).defaultSelectedOption || '';
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':

                                this.customElementData[elementIdList[i]] = "";
                                if (this.lookUpUIElementById().get(key).attachmentSettings) {
                                    const el = this.lookUpUIElementById().get(key);
                                    el.attachmentSettings = { ...el.attachmentSettings, attachmentGrp: null };
                                }
                                break;
                            case 'number':
                                this.customElementData[elementIdList[i]] = "";
                                break;
                            case 'date':
                            case 'datetime':
                                this.customElementData[elementIdList[i]] = "";
                                break;
                            case 'timeControlled':
                                this.customElementData[elementIdList[i]] = "";
                                this.customElementData[elementIdList[i].elementId + 'ev2'] = "";
                                this.customElementData[elementIdList[i].elementId + 'ev3'] = "";
                                break;
                            default:
                                break;
                        }
                    }
                });
            }
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb: CaCustomData[], validationOnly: any, caLetter?: string, moduleName?: AttachmentModuleName, isfromOtherModule?: boolean) {
        let customElementData = validationOnly ? {} : this.customElementData;
        if (!listNullOrEmpty(dataFromDb)) {
            for (let i = 0; i < dataFromDb.length; i++) {
                if (caLetter && caLetter != dataFromDb[i].caLetter) {
                    continue;
                }
                if(this.lookUpUIElementById()) {
                    this.lookUpUIElementById().forEach((value: TipQaUiElement, key: TipQaUiElementId) => {
                        if (dataFromDb[i].elementId == value.elementId) {
                            switch (value.elementType) {
                                case 'input':
                                case 'checkbox':
                                case 'dropdown':
                                    customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                    break;
                                case 'radiogroup':
                                    this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue? dataFromDb[i].textValue : this.lookUpUIElementById().get(dataFromDb[i].elementId).defaultSelectedOption;
                                    break;
                                case 'textarea':
                                case 'attachmentbarWithTextarea':
                                    if ( dataFromDb[i].textMtsn ) {
                                        if (validationOnly) {
                                            customElementData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                        } else {
                                            if (isfromOtherModule) {
                                                this.getMemoTextByMtsnFromOtheModule( dataFromDb[i].textMtsn, moduleName).then( data => {
                                                    value.memoTextOriginal = "";
                                                    customElementData[ dataFromDb[i].elementId ] = data.text;
                                                });
                                            } else {
                                                this.getMemoTextByMtsn( dataFromDb[i].textMtsn).then( data => {
                                                    customElementData[ dataFromDb[i].elementId ] = data.text;
                                                    value.memoTextOriginal = "";
                                                    this.refreshDataSource.update(v => v + 1);
                                                });
                                            }
                                        }
                                    } else {
                                        customElementData[ dataFromDb[i].elementId ] = "";
                                    }
                                    if ( dataFromDb[i].attachmentGrp ) {
                                        if ( !validationOnly ) {
                                            if (isfromOtherModule) {
                                                let fromModule = moduleName == "NC" ? "CA" : moduleName;
                                                this.copyAttachmentFromSourceModuleToDestModule(fromModule, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                                    "CA", this.userData.businessUnit).then(data => {
                                                        value.attachmentSettings = { ...value.attachmentSettings, attachmentGrp: data };
                                                });
                                            } else {
                                                value.attachmentSettings = { ...value.attachmentSettings, attachmentGrp: dataFromDb[i].attachmentGrp };
                                            }
                                        }
                                    } else if(value.attachmentSettings) {
                                        value.attachmentSettings = { ...value.attachmentSettings, attachmentGrp: dataFromDb[i].attachmentGrp };
                                    }
                                    break;
                                case 'number':
                                    customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                    break;
                                case 'date':
                                case 'datetime':
                                case 'datetimewithstamp':
                                    customElementData[dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                                    break;
                                case 'timeControlled':
                                    customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                    customElementData[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                    customElementData[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                    break;
                                default:
                                    break;
                            }
                        }
                    });
                }
            }
        }

        return customElementData;
    }

    // loadCustomElementsDataForValidation ( caLines ) {
    //     var deferred = this.$q.defer();
    //     var promiseList = [];
    //     let elementIdList = [];
    //     if (this.lookUpUIElementById) {
    //         for (var key in this.lookUpUIElementById) {
    //             if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
    //                 elementIdList.push(this.lookUpUIElementById[key].elementId);
    //             }
    //         }
    //     }
    //     this.customElementDataByLetter = {};
    //     for ( let i = 0; i < caLines.length;i++ ) {
    //         let promise = this.loadCustomElementDataForLine( i, elementIdList, caLines, caLines[i].caLetter );
    //         promiseList.push( promise );
    //     }

    //     Promise.all( promiseList ).then( function () {
    //         deferred.resolve( [] );
    //     } );
    //     return deferred.promise;
    // }

    // loadCustomElementDataForLine ( lineIndex, elementIdList, caLines, caLetter ) {
    //     var deferred = this.$q.defer();
    //     if ( lineIndex > -1 && caLines.length > lineIndex && elementIdList.length > 0 ) {
    //         let promise1 = this.getCustomElementsDataByLetterForValidation( elementIdList, caLetter );
    //         Promise.all( [ promise1 ] ).then( function () {
    //             deferred.resolve( [] );
    //         } );
    //     } else {
    //         deferred.resolve( [] );
    //     }
    //     return deferred.promise;
    // }

    /**Get custom element data from DB */
    // getCustomElementsDataByLetterForValidation(elementIdList, caLetter) {
    //     //No need to call if there are no custom elements in screen
    //     if (this.domain.getCaRecord() && this.domain.getCaRecord()?.casn && elementIdList.length > 0) {
    //         let params = {
    //             "elementId": elementIdList,
    //             "casn": this.domain.getCaRecord()?.casn,
    //             "screenName": this.name,
    //             "caLetter": caLetter,
    //             "businessUnit": this.domain.getCaRecord()?.businessUnit
    //         };
    //         return this.angularDataService.getSavedCustomElementDataForCa(params).then(data => {
    //             data = data.data;
    //             let message = data.message;
    //             if (message) {
    //                 this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
    //                 showModal('#warningMessCa');
    //             } else {
    //                 if (data.customElementsData) {
    //                     let customElementData = this.assignCustomDataToElement(data.customElementsData, true);
    //                     this.customElementDataByLetter[caLetter] = lodash.cloneDeep(customElementData);
    //                 }
    //             }
    //         });
    //     }
    // }

    /**Save custom element data in DB*/
    saveCustomElementsData(caLetter?: string): Promise<void> {
        let dataToSave = this.createCustomElementDataDto();
        if (this.domain.getCaRecord() && this.domain.getCaRecord()?.casn) {
            let params = {
                "customElementsData": dataToSave,
                "loginId": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "casn": this.domain.getCaRecord()?.casn,
                "screenName": this.name,
                "caLetter": caLetter
            };
            return firstValueFrom(this.correctiveActionService.saveCustomElementDataForCa(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.showWarningMessage(this.warningMessage);
                    return Promise.reject();
                }
                else{
                    return Promise.resolve();
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn( mtsn?: number ): Promise<MemoResponseDTO> {
        let caParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'CA',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.correctiveActionService.getMemoText(caParams)).then(data => {
            return data ? data : null;
        } );
    }

    // Return memotext for mtsn from other modules
    getMemoTextByMtsnFromOtheModule(mtsn?: number, moduleName?: string) {
        let caParams = {
            "businessUnit": this.userData.businessUnit,
            "moduleType": moduleName,
            "rStatus": 'A',
            "mtsn": mtsn
        };
        return firstValueFrom(this.correctiveActionService.getMemoText(caParams)).then(data => {
            return data ? data : null;
        } );
    }

    /**Creat custom element data dto for save request*/
    createCustomElementDataDto() {
        let customElementDataDTO: CustomElementDataDTO[] = [];
        if (this.customElementData) {
            //TODO: Time duration element for CA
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
                    data.elementId =  parseInt(key);
                    data.carryForwardData =  ((this.lookUpUIElementById() &&
                        this.lookUpUIElementById().has(key)) ? tfToBoolean(this.lookUpUIElementById().get(data.elementId).carryForwardData) : null);
                        data.guiElementsFk = this.lookUpUIElementById().get(data.elementId).guiElementsPk;
                    switch (this.lookUpUIElementById().get(data.elementId).elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if ((data.memoText != this.lookUpUIElementById().get(data.elementId).memoTextOriginal || this.saveCustomDataFromOtherModule
                                    && (!this.lookUpUIElementById().get(data.elementId).textMtsn || 'memoTextOriginal' in this.lookUpUIElementById().get(data.elementId))) || this.saveCustomDataFromOtherModule) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById().get(data.elementId).attachmentSettings && this.lookUpUIElementById().get(data.elementId).attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById().get(data.elementId).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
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

    protected isSegmentLabelEditAllowed(): boolean {
        return this.isFromCaUIConfig();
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
    prepareElementToDisplay(element: CustomElementDTO, isFieldReadOnly: boolean = false): TipQaUiElement {
        let elementToView: TipQaUiElement = element as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.carryForwardData = elementToView.carryForwardData == "T" ? true : false;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;

        if (this.name == "caIdentification") {
            elementToView.isLocked = elementToView.isLocked === "T" ? true : false;
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value for isLocked and canFlowOver
            elementToView.orignalIsLocked = lodash.cloneDeep(elementToView.isLocked);
            elementToView.orignalCanFlowOver = lodash.cloneDeep(elementToView.canFlowOver);
        }
        if (this.isFromCaUIConfig()) {
            elementToView.isRequiredIconVisible = true;
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.isEditWithoutReversingIconVisible = true;
            elementToView.typeCodeChangeEvent = () => {
                this.domain.updateCaType();
            };
        }
        if (this.name == "caIdentification") {
            elementToView.isFlowOverIconVisible = true;
            elementToView.isLockIconVisible = true;
        }
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        let isReadOnly = this.isFromCaUIConfig() || this.isStatusViewOnly || super.objectIsEmpty(this.domain.getCaRecord()) || isFieldReadOnly;
        elementToView.isReadOnly = isReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        if (this.isSegmentLabelEditAllowed()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.isCustomElementUpdated.set(true);
                this.domain.updateCaType();
            };
        }
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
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
        // elementToView.ngChangeEventName = "dataModified";
        // elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.dataSourceName = 'customElementData';
        elementToView.dataSource = this.customElementData;
        elementToView.ngChangeEvent = this.tipUiDataModified.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoForm.bind(this);
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isReadOnly);
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }
        return elementToView;
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        // Sync to lookUpUIElementById in case mergeUiLayout (Case 3) created a shallow-cloned
        // element for a different section — the clone shares attachmentSaveEvent (pointing back
        // to this elementToView) but is a different object in the map.
        if (this.lookUpUIElementById()) {
            const lookUpEl = this.lookUpUIElementById().get(elementToView.id);
            if (lookUpEl && lookUpEl !== elementToView && lookUpEl.attachmentSettings) {
                lookUpEl.attachmentSettings.attachmentGrp = attachmentGrp;
            }
        }
        this.dataModified();
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation(): void {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let value of this.lookUpUIElementById().values()) {
            if (value.isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = (value.elementId) as number;
                spec.isRequired = value.isRequired ? "T" : "F";
                spec.isLocked = value.isLocked ? "T" : "F";
                spec.canFlowOver = value.canFlowOver ? "T" : "F";
                spec.segmentLabel = value.segmentLabel;
                elementSpecData.push(spec);
            }
        }
        let moduleFk = this.domain.getCaType() ? this.domain.getCaType()?.caTypePk : 0;
        let moduleRev = this.domain.getCaType() ? this.domain.getCaType()?.typeRev : 0;
        if (this.hasCustomElement() && this.isCustomElementUpdated()) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk": moduleFk,
                "moduleRev": moduleRev,
                "moduleName": "CA",
                "loginId": this.userData.loginId,
                "elementSpecData": elementSpecData,
                "screenName": this.name,
                "businessUnit": this.userData.businessUnit
            };
            this.correctiveActionService.updateRecordsToElementsRelation(params).subscribe(result => {
                let message = result.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.showWarningMessage(this.warningMessage);
                } else {
                    //
                    this.isCustomElementUpdated.set(false);
                }
            });
        }
    }

    updateCustomElementsValidations(): void {
        let tmpNCDrawerView = this.originalAdminDrawerView();
        if (tmpNCDrawerView) {
            let CADrawerViewDiff = tmpNCDrawerView.filter(x => !this.adminDrawerView().includes(x));
            CADrawerViewDiff.forEach(diffRecord => {
                if (diffRecord.elementType == "dropdown" && diffRecord.isCustomElement) {
                    this.isCustomElementUpdated.set(true);
                }
            });
        }
        this.originalAdminDrawerView.set([...this.adminDrawerView()]);
        if (this.lookUpUIElementById()) {
            for (var value of this.lookUpUIElementById().values()) {
                if (value.isCustomElement) {
                    if (value.isRequired != value.forceRequired) {
                        value.isRequired = value.forceRequired;
                        this.isCustomElementUpdated.set(true);
                    }
                    if ( this.name == "caIdentification") {
                        if (value.orignalIsLocked != value.isLocked) {
                            value.orignalIsLocked = value.isLocked;
                            this.isCustomElementUpdated.set(true);
                        }
                        if (value.orignalCanFlowOver != value.canFlowOver) {
                            value.orignalCanFlowOver = value.canFlowOver;
                            this.isCustomElementUpdated.set(true);
                        }
                    }
                }
            }
        }
    }

    loadCustomElementsDataForValidation ( caLines: CaLineAny[]): Promise<void> {
        var promiseList = [];
        let elementIdList = [];
        if (this.lookUpUIElementById()) {
            for (var value of this.lookUpUIElementById().values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId);
                }
            }
        }
        this.customElementDataByLetter =  new Map();
        for ( let i = 0; i < caLines.length;i++ ) {
            let promise = this.loadCustomElementDataForLine( i, elementIdList, caLines, caLines[i].caLetter );
            promiseList.push( promise );
        }

        return Promise.all(promiseList).then(() => {
            return;
        });
    }

    disableIconsForViewOnlyUsers(allElements: TipQaUiElement[][]) {
        if (this.isFromCaUIConfig() && this.userData.menuAccessMap.CAfrmCaType416.accessType != "E") {
            allElements.forEach(elements => {
                uiLayoutUtils.disableValidationIcons(elements);
            });
        }
    }

	loadCustomElementDataForLine (lineIndex?: number, elementIdList?: number[], caLines?: CaLineAny[], caLetter?: string): Promise<void> {
        if ( lineIndex > -1 && caLines.length > lineIndex && elementIdList.length > 0 ) {
            return this.getCustomElementsDataByLetterForValidation( elementIdList, caLetter );
        } else {
            return Promise.resolve();
        }
    }

    /**Get custom element data from DB */
	getCustomElementsDataByLetterForValidation(elementIdList: number[], caLetter: string) {
        //No need to call if there are no custom elements in screen
        if (this.domain.getCaRecord() && this.domain.getCaRecord().casn && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "casn":         this.domain.getCaRecord().casn,
                "screenName":   this.name,
                "caLetter":     caLetter,
                "businessUnit": this.domain.getCaRecord().businessUnit
            };
            return firstValueFrom(this.correctiveActionService.getSavedCustomElementDataForCa(params)).then(data => {
                let message = data?.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        let customElementData = this.assignCustomDataToElement(data.customElementsData, true);
                        this.customElementDataByLetter[caLetter] = lodash.cloneDeep(customElementData);
                    }
                }
            });
        }
    }

    canEditThisRecord(record: ExtendedCaRecord): boolean{
        let setup = this.domain.getCaType();
        let currentLoginId = this.userData.loginId;
        return !(record && setup && currentLoginId && record.caStatus == 'WCL'
                && setup.restrictCls == 'T' && !this.isSameLoginIdOrValidApprGrpMember(currentLoginId, record.caWhoResp, this.enums.MODULE_NAME.CA));
    }

    /**
     * Checks if a data segment can be edited based on toggle and permissions
     *
     * For data segments, toggle + permission control editability for ALL statuses:
     * - Toggle OFF → Always READ-ONLY (regardless of status or permission)
     * - Toggle ON + Status = VD → Always READ-ONLY
     * - Toggle ON + Status = CLS → Check alwEditWoRevCls permission
     * - Toggle ON + Any other status → Check alwEditWoRev permission
     *
     * @param element The UI element (data segment) to check
     * @param allowedStatuses Array of statuses where edit is normally allowed (not used for data segments)
     * @returns true if segment can be edited
     * Implements requirements TFS-2456350-AJG-0006.01, 0006.02, 0006.03, 0007.01-0010.06
     */
    canEditSegmentWithoutReversing(element: TipQaUiElement, allowedStatuses: string[]): boolean {
        const currentStatus = this.caRecord()?.caStatus;

        if (!currentStatus || !element) {
            return false;
        }

        // VD status cannot be edited even with toggle
        if (currentStatus === 'VD') {
            return false;
        }

        const caPwAdmin = this.domain.getCaPwadmin();

        // Check for closed status - requires specific permission for closed status
        // TFS-2456350-AJG-0003.05: CLS + Toggle OFF + Permission ON → Read-only
        if (currentStatus === 'CLS') {
            return element.canEditWithoutReversing === true && caPwAdmin?.alwEditWoRevCls === 'T';
        }

        // For ALL other statuses (including normal editable statuses like NEW, NA, WCA, WFL, WCL)
        // requires permission 1
        return element.canEditWithoutReversing === true && caPwAdmin?.alwEditWoRev === 'T';
    }

    /**
     * Determines if a segment should be read-only based on comprehensive edit checks
     * @param element The UI element
     * @param allowedStatuses Array of statuses where edit is normally allowed for this tab
     * @returns true if element should be read-only
     * Implements requirements TFS-2456350-AJG-0006.01, 0006.02, 0006.03
     */
    isSegmentReadOnly(element: TipQaUiElement, allowedStatuses: string[]): boolean {
        // Basic permission checks
        if (!this.domain.userHasEditAccess() ||
            !this.domain.relatedCaTypeAllowsEdit()) {
            return true;
        }

        const currentStatus = this.caRecord()?.caStatus;

        // If status is in the normally-editable set for this tab, the feature does not apply —
        // fields remain editable as they always were. The "Edit without Reversing" feature only
        // adds editability for statuses outside this set.
        if (allowedStatuses.includes(currentStatus)) {
            return false;
        }

        // Status is outside the normal editable range → check toggle + permission
        return !this.canEditSegmentWithoutReversing(element, allowedStatuses);
    }

    isRelatedCATypeAllowsToProcess () {
        let isCATypeAlwToClose: boolean = false;
        if (this.domain.getCaRecord() && this.domain.getCaRecord()?.caStatus && this.domain.getCaRecord()?.caStatus == 'WCL') {
            isCATypeAlwToClose = this.userData.allowDenyMap.CATypesClose.includes(this.domain.getCaRecord()?.caType);
        }
        return this.domain.relatedCaTypeAllowsEdit() || isCATypeAlwToClose;
    }

    // check the view-only user in caType screen
	isViewOnlyUIConfig(): boolean {
		return this.isFromCaUIConfig() && this.caTypeDomain && ((this.caTypeDomain.isScreenReadOnly ? true : false) || !this.userData.isWebAdmin);
	}

    getSortableOptionsProperties(view: TipQaUiElement[], updateTypeFunc: Function): TipUiSortableOptions {
        return {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    console.log("RECEIVING");
                    view.map((i)=> {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    updateTypeFunc();
                }
                this.updating = false;
            }
        };
    }

    tipUiDataModified() {
        // separate method because dataModified expect a boolean as first param and current tipui will always send an event in that place
        this.dataModified();
    }

    tipUiDataModifiedAttachment(attachmentGrp: number, element: TipQaUiElement) {
        // separate method because dataModified expect a boolean as first param and current tipui will always send an event in that place
        element.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    dataModified(lockRecord = true) {
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm().openZoomMemoForm(element)
    }

    getAttachmentSettings(isReadOnly: boolean) {
        let attachmentSetting = {
            "isViewOnly": isReadOnly,
            "moduleType": "CA",
            "canInsertAttachment": true,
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

    processCa ( params ) {
        return this.correctiveActionService.processCa( params ).subscribe( result => result );
    }

    unlockCa(casn?: number, cleanup?: any, hideLoadPanel?: boolean) {
        if (casn != 0) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId": this.userData.loginId,
                "lockSN": casn,
                "moduleCode": "CA"
            };
            this.correctiveActionService.unlockCa(params, cleanup, hideLoadPanel).subscribe(() => {});
            this.domain.setSelectedViewOnlyStatus(true);
            this.setReassignButton();
            this.updateLockStatus(0, false);
        }
    }

    lockCaRecord(casn): Promise<RecordLockStatusDTO> {
        if (casn && this.domain.lockedSn() != this.caRecord()?.casn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            return this.lockCa(casn).then((result)=>{
                this.recordLockIsProcessing = false;
                return result;
            });
        } else {
            return Promise.resolve(null);
        }
    }

    lockCa(casn: number): Promise<RecordLockStatusDTO> {
        if (casn) {
            let params: RecordLockingRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId": this.userData.loginId,
                "lockSN": casn,
            };
            return firstValueFrom(this.correctiveActionService.lockCa(params)).then(result => {
                if (result && result && result.lockStatus) {
                    this.domain.recordLockStatusMessage.set(generateRecordLockInfoMessage(this.lang(), result.lockStatus));
                    if (result.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.setSelectedViewOnlyStatus(false);
                        if (result.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("CA", casn).then(() => {
                                        return result.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return result.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(casn, false);
                        }
                    } else {
                        this.updateLockStatus(0, true);
                        this.domain.setSelectedViewOnlyStatus(true);
                    }
                    return result.lockStatus;
                }
                return null;
            });
        }
    }

    reassignCa (event: ReassignFindFormReassignEvent) {
        this.reassignFindForm.unloadComponent();
        let caRecord = this.domain.getCaRecord();
        if (!isNullOrEmpty(caRecord?.caWhoResp) && caRecord?.caWhoResp == event.newWhoResp) {
            this.warningMessage = this.lang().SAME_WHO_RESP_REASSIGN_WARN;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.unlockCa(caRecord.casn);
        } else if ( !isNullOrEmpty( caRecord?.casn ) && caRecord?.casn != 0 ) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    event.newWhoResp,
                "supplier":                   caRecord?.caSupplier,
                "siteCode":                   caRecord?.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  event.ccLoginId
            };
            this.correctiveActionService.validateDocumentReassignmentUser(validationParams).subscribe( data => {
                if ( data?.message ) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockCa(caRecord.casn);
                } else if (!data?.valid) {
                    this.warningMessage = this.lang().INVALID_REASSIGNMENT;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockCa(caRecord.casn);
                } else {
                    let params: any = {
                        "businessUnit":      this.userData.businessUnit,
                        "supplierNumber":    caRecord?.caSupplier,
                        "casn":              caRecord?.casn,
                        "reassignComntText": event.reassignComntText ? event.reassignComntText : null,
                        "newCaWhoResp":      event.newWhoResp,
                        "isSupplier":        this.userData.restrictSupplier ? true : false,
                        "ccLoginId":         event.ccLoginId ? event.ccLoginId : ""
                    };
                    this.correctiveActionService.reassignCa( params ).subscribe( data =>{
                        if ( data?.message ) {
                            this.warningMessage = data.message;
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.updateCaRecordFieldAfterReassign(data?.caRecord );
                            this.warningMessage = this.lang().CA_REASSIGNED_TO + " " + data.caRecord?.caWhoResp;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.domain.dispatchEvent('CA_REASSIGNED');
                        }
                        this.unlockCa(caRecord.casn);
                    } );
                }
            });
        } else {
            this.warningMessage = this.lang().SAVE_CA_FIRST;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.unlockCa(caRecord.casn);
        }
    }

    updateCaRecordFieldAfterReassign (data ): void {
        let caRecord = this.domain.getCaRecord();
        caRecord.whoModified = data.whoModified;
        caRecord.dateModified = frmtDateToDate(data.dateModified);
        caRecord.revision = data.revision;
        caRecord.nextEscDate = frmtDateToDate(data.nextEscDate);
        caRecord.lastEscLoginId = data.lastEscLoginid;
        caRecord.caWhoResp = data.caWhoResp;
        caRecord.correctPk = data.correctPk;
        this.domain.setCaRecord( caRecord );
        this.domain.setHeaderInfo( caRecord);
    }

    setReassignButton() {
        this.domain.setReassignEnabled(this.domain.userHasEditAccess() &&
            this.name.indexOf('calist') == -1 &&
            this.domain.getCaRecord() &&
            this.domain.getCaRecord()?.casn > 0 &&
            (!this.domain.getCaRecord()?.isCaViewOnly || this.domain.getCaRecord()?.isCaViewOnly == false) &&
            this.domain.getCaRecord()?.caStatus != 'CLS' && this.domain.getCaRecord()?.caStatus != 'VD' &&
            !this.domain.lockedByOther() &&
            this.domain.getCaPwadmin() && this.domain.getCaPwadmin().alwReassign == 'T'
            && ((this.domain.getCaType() && this.domain.getCaType()?.limitReassignToAuthor == "T")
                ? this.userData.loginId == this.domain.getCaRecord()?.caInspector : true)
            && this.domain.relatedCaTypeAllowsEdit());
    }

    updateLockStatus(lockSn: number, lockByOther: any) {
        this.domain.lockedSn.set(lockSn);
        this.domain.lockedByOther.set(lockByOther);
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number): Promise<void> {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "lockSN": lockSn,
            "moduleCode": moduleCode
        };

        return firstValueFrom(this.correctiveActionService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    isCustomElementValid(element, chLetter): void {
        $log.info("isElementValid --> " + element);
        let customElementData = this.customElementDataByLetter[chLetter];
        if (element.isRequired && element.isCustomElement && customElementData && ((element.elementType == 'checkbox' && customElementData[element.bindValue] == 'F') || this.isNullOrEmpty(customElementData[element.bindValue]))) {
            this.lookUpUIElementById().get(element.id).drawRedBorder = true;
            this.validData.set(false);
            if (element.elementType == 'number') {
                this.warningMessage = this.lang().ENTER_VALID_QUANTITY;
            } else {
                this.warningMessage = this.lang().ENTER_VALID_VARIABLE;
            }
            if (element.isCustomElement) {
                this.warningMessage = this.warningMessage.replace("%1%", element.label);
            } else {
                this.warningMessage = this.warningMessage.replace("%1%", this.lang()[element.displayLabelID]);
            }
        } else {
            this.lookUpUIElementById().get(element.id).drawRedBorder = false;
        }
    }

    checkRecordLockStatus(lockSn: number): Promise<RecordLockStatusDTO> {
        let previouslock = (lodash.cloneDeep(this.domain.lockedByOther()) || this.domain.previousLock) ? true : false;
        this.domain.previousLock = false;
        this.domain.lockedByOther.set(false);
        this.domain.recordLockStatusMessage.set("");
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "lockSN": lockSn,
            "moduleCode": "CA"
        };
        return firstValueFrom(this.correctiveActionService.recordLockStatus(params)).then( result => {
            if (result) {
                if (result.isLocked && result.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage.set(generateRecordLockInfoMessage(this.lang(), result));
                    this.updateLockStatus(0, true);
                    this.setScreenViewOnly(true);
                } else if (result.isLocked && result.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage.set(generateRecordLockInfoMessage(this.lang(), result));
                    if (result.lockedInOtherSession === 'T') {
                        return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("CA", lockSn).then(() => {
                                    return result;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                                this.setScreenViewOnly(true);
                            }
                            return result;
                        });
                    } else {
                        this.updateLockStatus(lockSn, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                    if(previouslock) {
                        this.refreshSelectedRecord();
                    }
                }
                return result;
            }

            return null;
        });
    }

    onNotificationArrived(data) {
        if (data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenViewOnly(true);
            let message = generateRecordLockInfoMessage(this.lang(), data);
            this.domain.recordLockStatusMessage.set(lodash.cloneDeep(message));
            this.domain.lockedByOther.set(true);
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "CA", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService": this.tipSharedService.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setScreenViewOnly(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    getNumberFromLetter(letter?: any): number {
        if ( letter?.length > 1 ) {
            return ( letter.charCodeAt( 0 ) - 64 ) * 26 + letter.charCodeAt( 1 ) - 65;
        } else {
            return letter?.charCodeAt( 0 ) - 65;
        }
    }

    getLetterFromNumber(currentNumber: number): string {
        if ( currentNumber < 0 ) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if ( currentNumber / 26 < 1 ) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode( ( currentNumber / 26 ) + 64 );
        }
        secondLetter = String.fromCharCode( ( currentNumber % 26 ) + 65 );
        return firstLetter + secondLetter;
    }

    getHighestCALine ( lines: CaLineAny[]) {
        if ( lines && lines.length > 0 ) {
            let largestCALineIndex = 0;
            for ( let i = 0; i < lines.length; i++ ) {
                if ( this.getNumberFromLetter( lines[i].caLetter ) > this.getNumberFromLetter( lines[largestCALineIndex].caLetter ) ) {
                    largestCALineIndex = i;
                }
            }
            return lines[largestCALineIndex];
        }
        return {};
    }

    getLowestCALine( lines: CaLineAny[]) {
        if ( lines && lines.length > 0 ) {
            let lowestCALineIndex = 0;
            for ( let i = 0; i < lines.length; i++ ) {
                if ( this.getNumberFromLetter( lines[i].caLetter ) < this.getNumberFromLetter( lines[lowestCALineIndex].caLetter ) ) {
                    lowestCALineIndex = i;
                }
            }
            return lines[lowestCALineIndex];
        }
        return {};
    }

    getNextCaLine( lines: CaLineAny[], currentLetter: string ) {
        if ( lines && lines.length > 0 ) {
            let newCALineIndex = 99999;
            let newLine = {};
            for ( let i = 0; i < lines.length; i++ ) {
                if ( this.getNumberFromLetter( lines[i].caLetter ) > this.getNumberFromLetter( currentLetter ) && this.getNumberFromLetter( lines[i].caLetter ) < newCALineIndex ) {
                    newCALineIndex = this.getNumberFromLetter( lines[i].caLetter );
                    newLine = lines[i];
                }
            }
            return newLine;
        }
        return {};
    }

    getPrevCaLine( lines?: CaLineAny[], currentLetter?: string ) {
        if ( lines && lines.length > 0 ) {
            let newCALineIndex = -1;
            let newLine = {};
            for ( let i = 0; i < lines.length; i++ ) {
                if ( this.getNumberFromLetter( lines[i].caLetter ) < this.getNumberFromLetter( currentLetter ) && this.getNumberFromLetter( lines[i].caLetter ) > newCALineIndex ) {
                    newCALineIndex = this.getNumberFromLetter( lines[i].caLetter );
                    newLine = lines[i];
                }
            }
            return newLine;
        }
        return {};
    }

    getCALine ( lines?: CaLineAny[], currentLetter?: string ) {
        if ( currentLetter != '' ) {
            if ( lines && lines.length > 0 ) {
                for ( let i = 0; i < lines.length; i++ ) {
                    if ( lines[i].caLetter === currentLetter ) {
                        return lines[i];
                    }
                }
            }
        }
        return {};
    }

    getCALineIndex ( lines?: CaLineAny[], currentLetter?: string ) {
        if ( lines && lines.length > 0 ) {
            for ( let i = 0; i < lines.length; i++ ) {
                if ( lines[i].caLetter === currentLetter ) {
                    return i;
                }
            }
        }
        return -1; //Line doesn't exist
    }

    /**Called when user click on Add Data segment from CA Type setup */
    addDataSegment() {
        this.dataSegmentFindForm.loadComponent()
        .then(element => {
            let findFormParams = {
                "appliesTo": "CA"
            };
            element.showFindForm(findFormParams, false, false, false, true);
        });
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById().get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    // let newElementToAdd =  lodash.cloneDeep(selectedElements[i]);
                    // newElementToAdd.isRequired = 'T';
                    // this.prepareElementToDisplay(newElementToAdd, true);
                    let newElement = lodash.cloneDeep(selectedElements[i]);
                    let newElementToAdd = this.prepareElementToDisplay(newElement, true);
                    this.adminDrawerView.update(view => [...view, newElementToAdd]);
                    this.lookUpUIElementById().set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement.set(true);
                    this.isCustomElementUpdated.set(true);
                    this.caTypeDomain.saveDataDisable = false;
                }
            }
        }
    }

    resetEditFlags() {
        this.domain.setIsCaCreating(false);
        this.domain.setIsCaUpdating(false);
    }

    navigateToIdentification () {
        this.navigate(['/app/correctiveaction/caidentification'], {});
    }

    isEditingRecord() {
        return (this.domain.getIsCaCreating() || this.domain.getIsCaUpdating());
    }

    navigateToIdentificationCreate () {
        if (this.navigationService.getCurrentState().name.includes('/app/correctiveaction/caidentification')) {
			this.domain.dispatchEvent( 'CA_RECORD_CREATE' );
        } else {
            this.navigate(['/app/correctiveaction/caidentification'], {});
        }
    }

    isGoingToIdentificationToCreate(goingToState) {
        return goingToState.includes("/app/correctiveaction/caidentification") && this.domain.getIsCaCreating();
    }

    showInfoDrillDown(caption: string, params: InfoDrilldownRequestDTO): void {
        this.domain.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, params);
            })
    }

    isCustomElementValidReturn(element, chLetter) {
        $log.info("isElementValid --> " + element);
        let warningMess = "";
        let customElementData = this.customElementDataByLetter[chLetter];
        if (element.isRequired && element.isCustomElement && customElementData && (this.isNullOrEmpty(customElementData[element.bindValue]) ||  (element.elementType == "checkbox" && customElementData[element.bindValue] == "F"))) {
            this.lookUpUIElementById().get(element.id).drawRedBorder = true;
            this.validData.set(false);
            if (element.elementType == 'number') {
                warningMess = this.lang().ENTER_VALID_QUANTITY;
            } else {
                warningMess = this.lang().ENTER_VALID_VARIABLE;
            }
            if (element.isCustomElement) {
                warningMess = warningMess.replace("%1%", element.label) + " for letter:" + chLetter;
            } else {
                warningMess = warningMess.replace("%1%", this.lang()[element.displayLabelID]);
            }
        } else {
            this.lookUpUIElementById().get(element.id).drawRedBorder = false;
        }
        return warningMess;
    }

    getLoginIdGridConfig(container: string, gridComponent: GridComponent): TipGridConfig<AcIds> {
        let gridConfig = GridComponent.getGridDefaultConfig(container);//Load default config from Grid Component
        gridConfig.columns = this.getLoginIdGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            if (this.loginIdGridData().length > 0) {
                $log.info( 'onContentReady', e );
                superOnContentReady(e);
                var dataGrid = e.component;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes( [0]);
                    this.setData( e.component.getSelectedRowsData()[0] );
                } else {
                    this.setData( e.component.getSelectedRowsData()[0] );
                }
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick getLoginIdGridConfig', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData( e.data );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getLoginIdGridColumns(lang) {
       let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            }

        ];
        return columns;
    }

    setData ( data ) {
        if ( data ) {
            this.assignToTemp = data.loginid;
        }
    }

    isZeroNullOrEmpty ( field ) {
        if ( !field || field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    returnToParent() {
        let destination = this.domain.getCaReturnState();
        if (destination) {
            this.angularDataService.setCaReturning(true);
            const route = this.convertStateToRoute(destination);
            if (route == "/app/correctiveaction/caidentification") {
                this.navigateWithReload(route, { "casn": this.domain.caReturnStateCasn });
            } else if (!isNullOrEmptyString(this.domain.getStateToReturnFromParent())) {
                this.navigate([route], {"stateToReturn": this.domain.getStateToReturnFromParent()});
            } else {
                this.navigate([route], {});
            }
            this.domain.setCaReturnState(null);
        }
    }

    returnToModule() {
        if (this.domain.amIdentificationParams && this.domain.amIdentificationParams.amsn) {
            let params = {
                "amIdentificationParams": this.domain.amIdentificationParams
            };
            this.navigate(['/app/auditprocess/auditresult'], params);
        }
        this.domain.clearPreviousStateData();
    }

    openPopup82(isScreenViewOnly: boolean, caRecord, isRequired, letter) {
        return new Promise((resolve, reject) => {
            this.domain.popup5WhyComponent.loadComponent().then((element) => {
                let params = {
                    screenIsViewOnly : isScreenViewOnly,
                    moduleSn : caRecord.casn,
                    letter : letter,
                    record : caRecord,
                    isRequired : isRequired
                };
                this.moduleName = "CA";
                element.openPopup5Why(params);
                resolve('');
             });
        });
    }

    openCaPopup(popupId: number, isScreenViewOnly: boolean, caRecord: ExtendedCaRecord, isRequired: boolean, letter?: string): Promise<void> {
        return new Promise((resolve) => {
            Promise.all([
                this.loadPopupCodeSetupData(this.isPopupSetupDataNeeded(popupId)),
                this.loadWorkShiftData(popupId)
            ]).then(() => {
                let params = {
                    popupId:            popupId,
                    screenIsViewOnly:   isScreenViewOnly,
                    isPreview:          false,
                    moduleSn:           caRecord.casn,
                    letter:             letter,
                    record:             caRecord,
                    isRequired:         isRequired,
                    additionalParams:   this.prepareAdditionalParamsforTipPopup(popupId)
                };
                this.domain.tipPopupComponent.loadComponent().then((element) => {
                    element.openTipPopup(params);
                    resolve();
                });
            });
        });
    }

    isPopupEditable(popupModalStatus: string, editPopupWoReverseProperty: string): boolean {
	    return !this.isStatusViewOnly && (this.caRecord()?.caStatus === popupModalStatus
		    || (this.caRecord()?.caStatus == 'CLS' && editPopupWoReverseProperty === 'T'
			    && this.domain.getCaPwadmin().alwEditWoRevCls === 'T')
		    || (!['NEW','CLS', 'VD'].includes(this.caRecord()?.caStatus) && editPopupWoReverseProperty === 'T'
			    && this.domain.getCaPwadmin().alwEditWoRev === 'T'));
    }

    isAllowedAutoDisplay(caStatus: string): boolean {
        return caStatus == 'NEW' || caStatus == "WCA" || caStatus == 'WFL';
    }

    isPopupComplete(frcCmplt: string, caLines: CalineD[] | CalineCaCo[], warningMessage?: string): boolean {
        if (frcCmplt == 'T') {
            let incompleteLetterAndLineList = caLines.filter(caLine => caLine.popupComplete == 'F')
                .map((caLine) => {
                    return caLine.caLetter;
                });
            if (incompleteLetterAndLineList && incompleteLetterAndLineList.length > 0) {
                if (!isNullOrEmpty(warningMessage)) {
                    this.warningMessage = warningMessage;
                } else {
                    this.warningMessage = this.getVariMessage("POP_UP_INCOMPLETE_PRIOR_PROCESS_CA");
                }
                this.warningMessage = this.warningMessage.replace("%s%", incompleteLetterAndLineList.toString());
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        return true;
    }

    isPopupSetupDataNeeded(popupId: number) {
        return [
            TIP_POPUP_IDS.CA_CONCLUSION_POPUP
        ].includes(popupId);
    }

    prepareAdditionalParamsforTipPopup(popupId: number){
        let additionalParams: PopupAdditionalParamsType = {
            popupCodeSetupData: this.domain.popupCodeSetupData
        };

        if(popupId == TIP_POPUP_IDS.CA_CONCLUSION_POPUP) {
            this.populateadditionalParamsForCaConclusionPopup(additionalParams);
        } else if(popupId == TIP_POPUP_IDS.CA_DISCREPANCY_POPUP_1) {
            additionalParams.modalWidth = "1100px";
        } else if (popupId == TIP_POPUP_IDS.CA_MARINE_LOCATION_POPUP) {
            additionalParams.modalWidth = "1700px";
        } else if (popupId == TIP_POPUP_IDS.CA_ENVIRONMENTAL_POPUP) {
            this.populateAdditionalParamsForCaEnvironmentalPopup(additionalParams);
        }

        return additionalParams;
    }

    loadPopupCodeSetupData(isPopupSetupDataNeeded: boolean): Promise<void> {
        if(!isNullOrUndefined(this.domain.popupCodeSetupData) || !isPopupSetupDataNeeded) {
            return Promise.resolve();
        }
        return new Promise((resolve) => {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            return this.correctiveActionService.getPopupCodeSetupData(params).subscribe(data => {
                if (!isNullOrUndefinedOrOnlySpaces(data.message)) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.popupCodeSetupData = data;
                }
                resolve();
            });
        });
    }

    loadWorkShiftData(popupId: number): Promise<void> {
        if(popupId !== TIP_POPUP_IDS.CA_ENVIRONMENTAL_POPUP) {
            return Promise.resolve();
        }
        if(!isNullOrUndefined(this.domain.workShiftList)) {
            return Promise.resolve();
        }
        return new Promise((resolve) => {
            const workShiftParams: WorkShiftListRequestDTO = {
                businessUnit: this.userData.businessUnit,
                rStatus: 'A',
                includeChild: false
            };
            this.angularDataService.getWorkShiftList(workShiftParams).pipe(map(result => result.body)).subscribe({
                next: (data) => {
                    if (data.message) {
                        console.error('Work shift API error:', data.message);
                        this.domain.workShiftList = [];
                    } else {
                        this.domain.workShiftList = data.workShiftList?.map(workShift => ({
                            "id": workShift.workShift,
                            "name": workShift.workShift
                        })) || [];
                    }
                    resolve();
                },
                error: (error) => {
                    console.error('Error fetching work shifts:', error);
                    this.domain.workShiftList = [];
                    resolve();
                }
            });
        });
    }

    populateadditionalParamsForCaConclusionPopup(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.modalWidth = "1200px";
        additionalParams.dropDownData = {
            "validationRequiredList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.CA_CONCLUSION_POPUP_VALIDATION_REQUIRED && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "verifiedList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.CA_CONCLUSION_POPUP_VERIFIED && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "caEffectivityRequiredList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.CA_CONCLUSION_POPUP_CA_EFFECTIVITY_REQUIRED && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "adverseEffectOnDeviceList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.CA_CONCLUSION_POPUP_ADVERSE_EFFECT_ON_DEVICE && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
        };
    }

    populateAdditionalParamsForCaEnvironmentalPopup(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.dropDownData = {
            "genderList": [
                {"id": "", "name": ""},
                {"id": "M", "name": "M"},
                {"id": "F", "name": "F"}
            ],
            "workShiftList": [
                {"id": "", "name": ""},
                ...(this.domain.workShiftList || [])
            ]
        };
    }

    isPopupRequired(): boolean {
        switch(this.caRecord()?.caStatus) {
            case 'WCA':
                return this.caType?.frcCmpltCaPop == 'T';
            case 'NEW':
                return this.caType?.frcCmpltDisPop == 'T'
            case 'WFL':
                return this.caType?.frcCmpltFlwPop == 'T'
        }
    }

    checkPopupDataCompleted(caLines: CalineD[] | CalineCaCo[]): Promise<void> {
        return new Promise((resolve,reject) => {
            if ( !this.isPopupRequired() || this.isPopupComplete('T', caLines, null)) {
                resolve();
            } else {
                reject();
            }
        });
    }

    checkAutoDisplayPopup(self: any, status: string, isAutoDisplayEnabled: string): void {
        let isAutoDisplayPopup = (this.caType && isAutoDisplayEnabled == 'T' && (this.isAllowedAutoDisplay(this.caRecord()?.caStatus)));
        if (isAutoDisplayPopup) {
            switch(status) {
                case 'NEW':
                    self.showDisPopUp();
                    break;
                case 'WCA':
                    self.showCAPopUp();
                    break;
                case 'WFL':
                    self.showFlwPopUp();
                    break;
            }
        }
    }

 //update selected row after unlock from another user.
    refreshSelectedRecord(): void {

        let self = this;
        this.domain.isRecordRefreshing = true;
        let params = {
            "loginId":      self.userData.loginId,
            "businessUnit": self.userData.businessUnit,
            "casn":         this.domain.headerInfo().casn
        };
        this.correctiveActionService.getCaRecord(params).subscribe(data => {
            if (data?.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.setCaData(data);
                this.domain.setHeaderInfo(this.domain.getCaData()?.caResults);
                this.domain.dispatchEvent("RECORD_REFRESHED");
            }
        });
    }

    override hasUnsavedChanges(): boolean {
        $log.info("CA hasUnsavedChanges called - isCaCreating:", this.domain.getIsCaCreating(), "isCaUpdating:", this.domain.getIsCaUpdating());

        // Check if user is currently creating or updating a record
        if (this.domain.getIsCaCreating() || this.domain.getIsCaUpdating()) {
            $log.info("CA has unsaved changes - creating/updating flag is true");
            return true;
        }

        // Check if form data has been modified by comparing with original copy
        // Use domain's shared caDataCopy so all controller instances see the same copy
        const caDataCopy = this.domain.getCaDataCopy();
        $log.info("CA data check - caData exists:", !!this.domain.getCaData(), "caDataCopy exists:", !!caDataCopy);

        if (this.domain.getCaData() && caDataCopy) {
            // Exclude auto-modified properties: dates (formatting changes) and UI-helper lists
            const excludedResultsProps = [
                'supplierList', 'factoryList', 'fracasIdentifierList', 'partCriticalityList',
                'siteCodeList', 'locationCodeList',
                'caDateCreat', 'dateModified', 'flwDateModified'
            ];

            // Create comparison copies without excluded properties
            const currentData = lodash.cloneDeep(this.domain.getCaData());
            const copyData = lodash.cloneDeep(caDataCopy);
            if (currentData.caResults) {
                currentData.caResults = lodash.omit(currentData.caResults, excludedResultsProps);
            }
            if (copyData.caResults) {
                copyData.caResults = lodash.omit(copyData.caResults, excludedResultsProps);
            }

            const hasDataChanges = !lodash.isEqual(currentData, copyData);
            $log.info("CA data comparison - hasDataChanges:", hasDataChanges);
            if (hasDataChanges) {
                $log.info("CA form has unsaved changes detected via data comparison");
                return true;
            }
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking CA records on confirmed exit");
        // Unlock if we have a valid casn, regardless of lockedSn state
        // to ensure we don't miss unlocking due to timing issues
        if (this.domain.getCaData()?.caResults?.casn) {
            $log.info("CA unlocking casn:", this.domain.getCaData().caResults.casn, "lockedSn:", this.domain.lockedSn());
            this.unlockCa(this.domain.getCaData().caResults.casn, true);
        } else {
            $log.info("CA no valid casn to unlock - caData:", !!this.domain.getCaData(), "casn:", this.domain.getCaData()?.caResults?.casn);
        }
    }
}

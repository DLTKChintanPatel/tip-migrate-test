'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, QueryList, ViewChild, ViewChildren} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import moment from "moment";
import { CmEngChngReqRelDTO } from "src/sm_client/app/common/dataservice/domain/cmEngChngReqRelDTO.model";
import { CmRecord } from "src/sm_client/app/common/dataservice/domain/cmRecord.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipQaDropDownSelectOptions, TipQaUiElement, TipQaUiElementId } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { ChangeManagementDomain, ExtendedCmRecord } from "../changeManagement.domain";
import { ChangeManagementService } from "../changeManagement.svc";
import { ChangemanagementCommonController } from "../changeManagementCommon.controller";
import { CmProcessingService } from "./cmProcessing.svc";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { dateToFrmtDateDetailedWithoutAmPm } from "src/sm_client/app/utils/dateUtils";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { CmCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmCreateOrUpdateRequestDTO.model";
import { CmTaskPlanListRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmTaskPlanListRequestDTO.model";
import { FindFormNCRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormNcRequestDTO.model";
import { FindFormDmNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormDmNumberRequestDTO.model";
import { FindFormCorrectiveActionRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormCorrectiveActionRequestDTO.model";
import { ComplaintFindFormRequestDTO } from "src/sm_client/app/common/dataservice/dto/complaintFindFormRequestDTO.model";
import { FindFormChangeManagementListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormChangeManagementRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { CmEngChngReqRelListRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmEngChngReqRelListRequestDTO.model";
import { CmEngChngReqRelSaveDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmEngChngReqRelSaveDeleteRequestDTO.model";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { LoadLayoutResponseDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutResponseDTO.model";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipUiSortableComponent } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipValidationTypeInfoComponent } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { AssigneeRecordDataDTO } from "src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model";
import { getSnFromNumber } from "src/sm_client/app/utils/stringUtils";
import { ChangeManagementFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/changeManagementFindForm/changeManagementFindForm.component";
import { CorrectiveActionFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component";
import { DmNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dmNumberFindForm/dmNumberFindForm.component";
import { NonconformanceFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component";
import { FindFormChangeManagementResponseDTO } from "src/sm_client/app/common/dataservice/dto/findFormChangeManagementResponseDTO.model";
import { ComplaintFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/complaintFindForm/complaintFindForm.component";
import { ChComplaintFindFormDTO } from "src/sm_client/app/common/dataservice/dto/chComplaintFindFormDTO.model";
import { Correct } from "src/sm_client/app/common/dataservice/domain/correct.model";
import { Nonconform } from "src/sm_client/app/common/dataservice/domain/nonconform.model";
import { FindFormDmNumberRecordDTO } from "src/sm_client/app/common/dataservice/dto/findFormDmNumberRecordDTO.model";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import DxDataGrid, { CellPreparedEvent, Column } from 'devextreme/ui/data_grid';
import { CmTypeHist } from "src/sm_client/app/common/dataservice/domain/cmTypeHist.model";
import { CmTypeDomain } from "../../changeManagement/cmAdministration/cmModuleSetup/cmType/cmType.domain";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

interface CmProcessingRecord extends ExtendedCmRecord {
    categoryList?: TipQaDropDownSelectOptions[],
    changeDispositionList?: TipQaDropDownSelectOptions[],
    changeClassificationList?: TipQaDropDownSelectOptions[],
    changePriorityList?: TipQaDropDownSelectOptions[],
    processingComment?: string,
    changeDescComment?: string,
    reasonForChangeComment?: string,
    dmStatus?: string,
    ncStatus?: string,
    caStatus?: string,
    chStatus?: string,
    cmNumStatus?: string}

@Component({
    selector: 'cm-processing',
    templateUrl: './cmProcessing.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipZoomMemoFormComponent,
        TipQaUiComponent,
        TipUiSortableComponent,
        TipAdminUiDrawerComponent,
        TipInfoDrilldownComponent,
        PartNumberFindFormComponent,
        ReassigneeFindFormComponent,
        DataSegmentFindFormComponent,
        DmNumberFindFormComponent,
        NonconformanceFindFormComponent,
        CorrectiveActionFindFormComponent,
        ComplaintFindFormComponent,
        ChangeManagementFindFormComponent,
        TipValidationTypeInfoComponent
    ]
})
export class CmProcessingComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    cmRecord: CmProcessingRecord;
    standardView: TipQaUiElement[];
    engineeringSectionView: TipQaUiElement[];
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    sortableOptionsEngineeringSectionView: TipUiSortableOptions;
    changeDescCommentAttachSettings: TipAttachmentSettings;
    processingCommentAttachSettings: TipAttachmentSettings;
    reasonForChangeCommentAttachSettings: TipAttachmentSettings;
    receiving: boolean;
    updating: boolean;
    cmProcessingGridHelper: GridHelper;
    cmProcessingGridConfig: TipGridConfig<CmEngChngReqRelDTO>;
    cmProcessingGridData: CmEngChngReqRelDTO[];
    cmProcessingGridContainer: string;
    cmProcessingGridGenericName: string;
    currentProcessingGridRecord: CmEngChngReqRelDTO;
    currentProcessingGridOriginalRecord: CmEngChngReqRelDTO;
    currentProcessingGridRecordIndex: number;
    isCreatingNewGridRecord: boolean;
    filter: any;
    sortOptions: any;
    gridSettings: any;
    gridCanEdit: boolean;
    validationWarningMessage: string;
    thisContext: CmProcessingComponent = this;
    dmNumberFindFormParams: {};
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    dmNumberFindForm = new LazyLoadedChildHelper<DmNumberFindFormComponent>();
    nonconformanceFindForm = new LazyLoadedChildHelper<NonconformanceFindFormComponent>();
    correctiveActionFindForm = new LazyLoadedChildHelper<CorrectiveActionFindFormComponent>();
    complaintFindForm = new LazyLoadedChildHelper<ComplaintFindFormComponent>();
    changeManagementFindForm = new LazyLoadedChildHelper<ChangeManagementFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    @ViewChild(DmNumberFindFormComponent) set dmNumberFindFormInit(element: DmNumberFindFormComponent) {
        this.dmNumberFindForm.componentSetter(element);
    }
    @ViewChild(NonconformanceFindFormComponent) set nonconformanceFindFormInit(element: NonconformanceFindFormComponent) {
        this.nonconformanceFindForm.componentSetter(element);
    }
    @ViewChild(CorrectiveActionFindFormComponent) set causeCorrectiveFindFormInit(element: CorrectiveActionFindFormComponent) {
        this.correctiveActionFindForm.componentSetter(element);
    }
    @ViewChild(ComplaintFindFormComponent) set complaintFindFormInit(element: ComplaintFindFormComponent) {
        this.complaintFindForm.componentSetter(element);
    }
    @ViewChild(ChangeManagementFindFormComponent) set changeManagementFindFormInit(element: ChangeManagementFindFormComponent) {
        this.changeManagementFindForm.componentSetter(element);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element)
    }
    @ViewChild(TipAdminUiDrawerComponent) set adminUiDrawerInit(element: TipAdminUiDrawerComponent) {
        if(element) {
            element.handleAdminUIPaneOpenClose('CmProcessingParentId', false);
        }
    }
    @ViewChild(GridComponent) cmProcessingGrid: GridComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;
    
    constructor(public cmProcessingService: CmProcessingService, public cmTypeDomain: CmTypeDomain, domain: ChangeManagementDomain, changeManagementService: ChangeManagementService, tipSharedService: TipSharedService, notificationService: NotificationService, router: Router) {
        super("cmProcessing", domain, tipSharedService, notificationService, changeManagementService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.isFromUIConfig = false;
        this.domain.currentTab = this.name;
        this.cmProcessingGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_PROCESSING_GRID_CONTAINER;
        this.cmProcessingGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_PROCESSING_GRID_GENERIC_NAME;
        this.clearGridData();

        if (this.navigationService.getCurrentState().name?.includes('cmtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.cmRecord = {};
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
        }

        this.subscribeToEventQueueService(this.domain, "CM_RECORD_CHANGED", () => {
            this.clearGridData();
            this.subscribeForRecordLockNotification();
            this.initializeCmProcessingFields();
        });

        this.subscribeToEventQueueService(this.domain, "MAKE_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_CM", () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.cmTypeDomain, "CM_TYPE_RECORD_CHANGED", (recordSaved) => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            if (recordSaved.payload) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.cmTypeDomain, "CANCEL_CM_TYPE_CHANGES", () => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.cmTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.cmTypeDomain, "CM_SHOW_HISTORY_CHANGED", () => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeCmProcessingFields();
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "cmTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    initializeUILayout(): void {
        this.initAttachmentBars();
        this.loadUILayout().then(()=> {
            this.getCmTaskPlanList().then(()=>{
                this.initUISortingOptions();
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.engineeringSectionView);
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView);
                if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
                    uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
                    uiLayoutUtils.disableValidationIcons(this.engineeringSectionView);
                    uiLayoutUtils.disableValidationIcons(this.standardView);
                }
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
                this.enableDisableField();
                this.initCmProcessingGrid();
                if (this.isFromUIConfig) {
                    this.cmRecord = {};
                    this.uiConfigSetup();
                } else {
                    this.loadCustomElementsData(this.cmRecord);
                    this.loadMemoTextOfProcessingTab();
                    this.getAllAttachments();
                }
                if (this.isProcessingViewOnly()) {
                    this.setScreenViewOnly();
                }
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
            });
        });
    }

    getAllAttachmentBarSettings(): TipAttachmentSettings[] {
        let attachmentSettingsArray: TipAttachmentSettings[] = [];
        this.engineeringSectionView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isProcessingViewOnly(): boolean {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isCmStatusNewOrWp();
    }

    isCmStatusNewOrWp(): boolean {
        return this.isCmStatusNew() || this.isCmStatusWp();
    }

    isCmStatusWp(): boolean {
        return (this.domain.getCmRecord() && this.domain.getCmRecord().cmStatus == 'WP');
    }

    isCmStatusNew(): boolean {
        return (this.domain.getCmRecord() && this.domain.getCmRecord().cmStatus == 'NEW');
    }

    isViewOnlyForNewStatus(): boolean {
        return (this.isProcessingViewOnly() || this.isCmStatusNew());
    }

    getCmRecordForProcessing(): void {
        this.cmRecord = lodash.cloneDeep(this.domain.getCmRecord() ? this.domain.getCmRecord() : {});
    }

    getCombinedArrayOfAllSection(): TipQaUiElement[][] {
        return [ this.adminDrawerView, this.standardView, this.engineeringSectionView ];
    }

    initAttachmentBars(): void {
        this.changeDescCommentAttachSettings = {
            "isViewOnly":          this.isProcessingViewOnly(),
            "moduleType":          "CM",
            "canInsertAttachment": !this.isProcessingViewOnly(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.processingCommentAttachSettings = {
            "isViewOnly":          this.isViewOnlyForNewStatus(),
            "moduleType":          "CM",
            "canInsertAttachment": !this.isViewOnlyForNewStatus(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.reasonForChangeCommentAttachSettings = {
            "isViewOnly":          this.isViewOnlyForNewStatus(),
            "moduleType":          "CM",
            "canInsertAttachment": !this.isViewOnlyForNewStatus(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.processingCommentAttachSettings );
        this.setupAttachBars( this.changeDescCommentAttachSettings );
        this.setupAttachBars( this.reasonForChangeCommentAttachSettings );
    }

    /** Disable and enable field based on CM type */
    enableDisableField(): void {
        if (this.domain.getCmType()) {
            this.setElementState("owner", "F", this.domain.getCmType().ownerValidate, null, "F");
            this.setElementState("changeDisposition", this.isViewOnlyForNewStatus() ? "T" : "F", null, this.domain.getCmType().forceChangeDisposition, "F");
            this.setElementState("changeDescComment", "F", "O", "F", this.domain.getCmType().flowOverChangeDescription);
        }
    }

    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, canFlowOver: string): void {
        let uiElement: TipQaUiElement = this.lookUpUIElementById.get(element);
        if (!uiElement) {
            return;
        }
        uiElement.isReadOnly = (readOnlyValue == 'T');
        uiElement.validationType = validateValue;
        uiElement.isRequired = (validateValue == 'V' || this.isTrueValue(forceRequired));
        uiElement.forceRequired = this.isTrueValue(forceRequired);
        uiElement.canFlowOver = this.isTrueValue(canFlowOver);

        if (!this.isFromUIConfig && element == 'changeDisposition') {
            uiElement.isRequired = uiElement.isRequired && this.isCmStatusWp();
            uiElement.forceRequired = uiElement.forceRequired && this.isCmStatusWp();
        }
    }

    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    activateTypeCodeSetup(): void {
        uiLayoutUtils.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent(): void {
        uiLayoutUtils.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateCmType.bind(this));
    }

    updateCmType(): void {
        if (this.isWebAdminAndFromUiConfig()) {
            this.removeFieldsFromAdminDrawerView();
            this.updateCustomElementsValidations();
            this.cmTypeDomain.recordEdited = true;
            this.cmTypeDomain.saveDataDisable = false;
            this.domain.getCmType().ownerValidate = this.lookUpUIElementById.get("owner").validationType;
            this.domain.getCmType().forceChangeDisposition = this.lookUpUIElementById.get("changeDisposition").forceRequired ? "T" : "F";
            this.domain.getCmType().flowOverChangeDescription = this.lookUpUIElementById.get("changeDescComment").canFlowOver ? "T" : "F";
        }
    }

    loadUILayout(): Promise<LoadLayoutResponseDTO> {
        this.defaultUiFields();
        if (!objectIsEmpty(this.domain.getCmType()) && this.domain.getCmType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params: LoadLayoutRequestDTO = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getCmType().type,
                    "typeRev":      this.domain.getCmType().typeRev,
                    "businessUnit": this.domain.getCmType().businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && lodash.isString(result.layoutObject)) {
                        let uiLayoutObj = JSON.parse(result.layoutObject);
                        if (uiLayoutObj) {
                            // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                            this.processUILayoutString(uiLayoutObj);
                        }
                    } else {
                        if (result && result.message) {
                            // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                        }
                    }
                    return result;
                });
            });
        }
        return Promise.resolve({} as LoadLayoutResponseDTO);
    }

    processUILayoutString(uiLayoutObj: any): void {
        let allSavedElements: Map<string|number, TipQaUiElement> = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.standardView, uiLayoutObj.engineeringSectionView ]);
        let allDefaultElements: Map<string|number, TipQaUiElement> = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView, this.standardView, this.engineeringSectionView ]);
        let viewList: string[] = [ 'adminDrawerView', 'standardView', 'engineeringSectionView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName: string, uiLayoutObj: any, allSavedElements: Map<string|number, TipQaUiElement>, allDefaultElements: Map<string|number, TipQaUiElement>): void {
        if (uiLayoutObj[viewName]) {
            this[viewName] = uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
    }

    saveConfiguration(): void {
        this.updateRecordsToElementsRelation();

        let adminDrawerView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);
        let standardView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.standardView, true);
        let engineeringSectionView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.engineeringSectionView, true);
        let uiLayout = { "adminDrawerView": adminDrawerView, "standardView": standardView, "engineeringSectionView": engineeringSectionView };
        let uiLayoutString = JSON.stringify(uiLayout);

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getCmType().type,
            "typeRev":      this.domain.getCmType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        // TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage = this.getVariMessage("ERROR_SAVING_UI_LAYOUT") + result.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getSortableOptionsProperties(viewName: string): TipUiSortableOptions {
        return {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this[viewName].map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    this.updateCmType();
                }
                this.updating = false;
            }
        };
    }

    disableSortableOptions(): void {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsStandardView = {
            "disabled": true
        };
        this.sortableOptionsEngineeringSectionView = {
            "disabled": true
        };
    }

    initUISortingOptions(): void {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        this.sortableOptionsEngineeringSectionView = this.getSortableOptionsProperties('engineeringSectionView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly(): void {
        uiLayoutUtils.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeCmProcessingFields(): void {
        if(!this.isFromUIConfig) {
            this.getCmRecordForProcessing();
            this.populateDropdownLists();
            this.populateDefaultFields();
            this.populateStatusFields();
        }
        this.initializeUILayout();
        this.initializeGridCanEdit();
    }

    initializeGridCanEdit(): void {
        this.gridCanEdit = this.canEditCmProcessingGrid();
    }

    populateStatusFields(): void {
        this.populateDmStatus();
        this.populateNcStatus();
        this.populateCaStatus();
        this.populateChStatus();
        this.populateCmStatus();
    }

    populateDropdownLists(): void {
        this.getCategoryList();
        this.getChangeDispositionList();
        this.getChangeClassificationList();
        this.getChangePriorityList();
    }

    populateDefaultFields(): void {
        let cmType: CmTypeHist = this.domain.getCmType();

        if (!this.cmRecord.dueDate && this.isCmStatusNew() && lodash.get(cmType, "defaultDateDue", 0) > 0) {
            this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(data => {
                if (!data.message) {
                    let currentDate: Date = new Date(data.currentDate);
                    this.cmRecord.dueDate = moment(currentDate).add(cmType.defaultDateDue, "days").toDate();
                    this.dataModified();
                }
            });
        }
    }

    getCategoryList(): void {
        this.cmRecord.categoryList = lodash.cloneDeep(this.domain.categoryList)
            .map(item => ({
                "id":   item.category,
                "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
            }))
            .sort((item1, item2) => item1.name.localeCompare(item2.name));
    }

    getChangeDispositionList(): void {
        this.cmRecord.changeDispositionList = lodash.cloneDeep(this.domain.changeDispositionList)
            .map(item => ({
                "id":   item.changeDisposition,
                "name": item.changeDisposition + (item.changeDispositionDesc ? (' - ' + item.changeDispositionDesc) : '')
            }))
            .sort((item1, item2) => item1.name.localeCompare(item2.name));
    }

    getChangeClassificationList(): void {
        this.cmRecord.changeClassificationList = lodash.cloneDeep(this.domain.changeClassificationList)
            .map(item => ({
                "id":   item.changeClassification,
                "name": item.changeClassification + (item.changeClassificationDesc ? (' - ' + item.changeClassificationDesc) : '')
            }))
            .sort((item1, item2) => item1.name.localeCompare(item2.name));
    }

    getChangePriorityList(): void {
        this.cmRecord.changePriorityList = lodash.cloneDeep(this.domain.changePriorityList)
            .map(item => ({
                "id":   item.changePriority,
                "name": item.changePriority + (item.changePriorityDesc ? (' - ' + item.changePriorityDesc) : '')
            }))
            .sort((item1, item2) => item1.name.localeCompare(item2.name));
    }

    loadMemoTextOfProcessingTab(): void {
        this.cmRecord.processingComment = null;
        this.cmRecord.changeDescComment = null;
        this.cmRecord.reasonForChangeComment = null;

        this.getMemoTextByMtsn(this.cmRecord.processingMtsn).then(data => {
            this.cmRecord.processingComment = data?.text;
        });

        this.getMemoTextByMtsn(this.cmRecord.changeDescMtsn).then(data => {
            this.cmRecord.changeDescComment = data?.text;
        });

        this.getMemoTextByMtsn(this.cmRecord.reasonChangeMtsn).then(data => {
            this.cmRecord.reasonForChangeComment = data?.text;
        });
    }

    getAllAttachments(): void {
        this.processingCommentAttachSettings.attachmentGrp = this.cmRecord.processingAttachGrp;
        this.changeDescCommentAttachSettings.attachmentGrp = this.cmRecord.changeDescAttachGrp;
        this.reasonForChangeCommentAttachSettings.attachmentGrp = this.cmRecord.reasonChangeAttachGrp;
    }

    getReadOnlyCmRecordOnThisScreen() {
        return lodash.cloneDeep(this.cmRecord);
    }

    saveData(userAcceptedAllWarnings?: boolean): void {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let cmRecordParams: CmCreateOrUpdateRequestDTO = {
            "cmRecord":                   this.getReadOnlyCmRecordOnThisScreen() as CmRecord,
            "isCreating":                 this.domain.isCmCreating,
            "isUpdating":                 this.domain.isCmUpdating,
            "isDeleting":                 false,
            "userAcceptedAllWarnings":    userAcceptedAllWarnings,
            "businessUnit":               this.userData.businessUnit,
            "conditions":                 this.getListQueryConditions(),
            "processingCommentText":      this.cmRecord.processingComment,
            "changeDescCommentText":      this.cmRecord.changeDescComment,
            "reasonForChangeCommentText": this.cmRecord.reasonForChangeComment};
        this.formatDatesToString(cmRecordParams.cmRecord);

        this.changeManagementService.saveOrUpdateCmRecord(cmRecordParams).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            let message = data?.message;
            if (message) {
                if (data?.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.updateDmWhereUsedList();
                this.saveDataCompleted(data?.cmData, data?.cmListRow, cmRecordParams.isCreating);
                this.domain.doNotCheckRecordLockStatus = true;
                this.subscribeForRecordLockNotification();
                this.cmRecord = lodash.cloneDeep(this.domain.getCmRecord());
                this.saveCustomElementsData(this.domain.getCmRecord())
                    .then(() => this.initializeCmProcessingFields());
            }
        });
    }

    validateRequiredCustomFields(): boolean {
        let viewList: string[] = [ 'standardView', 'engineeringSectionView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    handleValidationErrors(message: string): any {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
    }

    saveProcessingCommentAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.cmRecord.processingAttachGrp = attachmentGrp;
        this.cmRecord.isProcessingAttachRevised = 'T';
        this.dataModified();
    }

    updateProcessingCommentText(): void {
        this.cmRecord.isProcessingTextRevised = 'T';
        this.dataModified();
    }

    saveChangeDescCommentAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.cmRecord.changeDescAttachGrp = attachmentGrp;
        this.cmRecord.isChangeDescAttachRevised = 'T';
        this.dataModified();
    }

    updateChangeDescCommentText(): void {
        this.cmRecord.isChangeDescTextRevised = 'T';
        this.dataModified();
    }

    saveReasonForChangeCommentAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.cmRecord.reasonChangeAttachGrp = attachmentGrp;
        this.cmRecord.isReasonChangeAttachRevised = 'T';
        this.dataModified();
    }

    updateReasonForChangeCommentText(): void {
        this.cmRecord.isReasonChangeTextRevised = 'T';
        this.dataModified();
    }

    openAddDataSegment(fromEngr?: boolean): void {
        this.dataSegmentFindForm.loadComponent().then(element => {
            super.addDataSegment(element, fromEngr);
        });
    }

    removeFieldsFromAdminDrawerView(): void {
        let removeableFields = this.getRemoveableFieldsFromAdminDrawer();
        let removeElement: TipQaUiElement = this.adminDrawerView.find(item => Object.keys(removeableFields).includes(item.id as string));
        let index: number = this.adminDrawerView.indexOf(removeElement);
        if (!isNullOrEmpty(removeElement) && index > -1) {
            this.adminDrawerView.splice(index, 1);
            this[removeableFields[removeElement.id]].push(removeElement);
        }
    }

    getRemoveableFieldsFromAdminDrawer() {
        return {
            'dueDate':  'standardView',
            'category': 'standardView'};
    }

    getCmTaskPlanList(): Promise<void> {
        let params: CmTaskPlanListRequestDTO = {
            "cmsn":         this.cmRecord.cmsn,
            "businessUnit": this.cmRecord.businessUnit
        };

        return firstValueFrom(this.cmProcessingService.getCmTaskPlanList(params)).then(data => {
            this.domain.cmTaskPlanGridData = data.cmTaskPlanList ? data.cmTaskPlanList : [];
        });
    }

    showNonEngineeringRequestFields(): boolean {
        return this.domain.getCmType() && this.domain.getCmType().cmStyle != 'engineeringChangeRequest';
    }

    defaultUiFields(): void {
        this.adminDrawerView = [];
        this.standardView = [
            {
                "id":                      "dueDate",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           true,
                "dataSource":              this.cmRecord,
                "bindValue":               "dueDate",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DUE"
            },
            {
                "id":                      "cmExtension",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmExtension",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXTENDED"
            },
            {
                "id":                      "owner",
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "owner",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngBlurEvent":             this.validateOwner.bind(this),
                "ngClickEvent":            this.openPersonApprovalGroupModal.bind(this),
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "OWNER"
            },
            {
                "id":                      "changePriority",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CHANGE_PRIORITY",
                "isVisible":               true,
                "isRequired":              this.domain.getCmType() && this.domain.getCmType().reqChangePriority == 'T',
                "isReadOnly":              false,
                "dataSource":              this.cmRecord,
                "bindValue":               "changePriority",
                "dropdownselection":       "changePriorityList",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "dateModified",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "changeDescComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CHANGE_DESC",
                "isVisible":               true,
                "isReadOnly":              this.isProcessingViewOnly(),
                "attachmentSettings":      this.changeDescCommentAttachSettings,
                "attachmentSaveEvent":     this.saveChangeDescCommentAttachments.bind(this),
                "dataSource":              this.cmRecord,
                "bindValue":               "changeDescComment",
                "width":                   "col-md-12",
                "ngChangeEvent":           this.updateChangeDescCommentText.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "disableResize":           this.isProcessingViewOnly(),
                "drawRedBorder":           this.domain.getCmType() && this.domain.getCmType().reqChangeDesc == 'T',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ];
        this.engineeringSectionView = [
            {
                "id":                      "processingComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isViewOnlyForNewStatus(),
                "attachmentSettings":      this.processingCommentAttachSettings,
                "attachmentSaveEvent":     this.saveProcessingCommentAttachments.bind(this),
                "dataSource":              this.cmRecord,
                "bindValue":               "processingComment",
                "width":                   "col-md-12",
                "ngChangeEvent":           this.updateProcessingCommentText.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "disableResize":           this.isViewOnlyForNewStatus(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "reasonForChangeComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "REASON_FOR_CHANGE",
                "isVisible":               true,
                "isReadOnly":              this.isViewOnlyForNewStatus(),
                "attachmentSettings":      this.reasonForChangeCommentAttachSettings,
                "attachmentSaveEvent":     this.saveReasonForChangeCommentAttachments.bind(this),
                "dataSource":              this.cmRecord,
                "bindValue":               "reasonForChangeComment",
                "width":                   "col-md-12",
                "ngChangeEvent":           this.updateReasonForChangeCommentText.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "disableResize":           this.isViewOnlyForNewStatus(),
                "drawRedBorder":           this.isCmStatusWp() && this.domain.getCmType() && this.domain.getCmType().reqReasonForChange == 'T',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "changeClassification",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CHANGE_CLASSIFICATION",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isRequired":              this.isCmStatusWp() && this.domain.getCmType() && this.domain.getCmType().reqChangeClassification == 'T',
                "isReadOnly":              this.isViewOnlyForNewStatus(),
                "dataSource":              this.cmRecord,
                "bindValue":               "changeClassification",
                "dropdownselection":       "changeClassificationList",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CHANGE_CLASSIFICATION"
            },
            {
                "id":                      "changeDisposition",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CHANGE_DISPOSITION",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isRequired":              false,
                "isReadOnly":              false,
                "dataSource":              this.cmRecord,
                "bindValue":               "changeDisposition",
                "dropdownselection":       "changeDispositionList",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CHANGE_DISPOSITION"
            },
            {
                "id":                      "category",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CATEGORY_CODE",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isRequired":              this.isCmStatusWp() && this.domain.getCmType() && this.domain.getCmType().reqCategoryCode == 'T',
                "isReadOnly":              this.isViewOnlyForNewStatus(),
                "dataSource":              this.cmRecord,
                "bindValue":               "category",
                "dropdownselection":       "categoryList",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CATEGORY_CODE"
            },
            {
                "id":                      "dmNum",
                "elementType":             "searchableInputWithStatus",
                "displayLabelID":          "DM_NUMBER",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "dmNum",
                "bindValue2":              "dmStatus",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openDmNumberFindForm.bind(this),
                "maxlength":               9,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "clearEvent":              this.clearSearchableInputWithStatusField.bind(this),
                "helpdoc_key":             "DM_NUMBER"
            },
            {
                "id":                      "ncNum",
                "elementType":             "searchableInputWithStatus",
                "displayLabelID":          "NC_NUMBER",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "ncNum",
                "bindValue2":              "ncStatus",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openNcNumberFindForm.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "clearEvent":              this.clearSearchableInputWithStatusField.bind(this),
                "helpdoc_key":             "NC_NUMBER"
            },
            {
                "id":                      "caNum",
                "elementType":             "searchableInputWithStatus",
                "displayLabelID":          "CA_NUMBER",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "caNum",
                "bindValue2":              "caStatus",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openCaNumberFindForm.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "externalLinkEvent":       this.navigateToCorrectiveAction.bind(this),
                "clearEvent":              this.clearSearchableInputWithStatusField.bind(this),
                "helpdoc_key":             "CA_NUMBER"
            },
            {
                "id":                      "chNum",
                "elementType":             "searchableInputWithStatus",
                "displayLabelID":          "CH_NUMBER",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "chNum",
                "bindValue2":              "chStatus",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openChNumberFindForm.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "clearEvent":              this.clearSearchableInputWithStatusField.bind(this),
                "helpdoc_key":             "CH_NUMBER"
            },
            {
                "id":                      "cmNum",
                "elementType":             "searchableInputWithStatus",
                "displayLabelID":          "CM_NUMBER",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmNum",
                "bindValue2":              "cmNumStatus",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openChangeManagementFindForm.bind(this),
                "maxlength":               12,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "clearEvent":              this.clearSearchableInputWithStatusField.bind(this),
                "helpdoc_key":             "CM_NUMBER"
            }
        ];

        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            uiLayoutUtils.disableValidationIcons(this.engineeringSectionView);
            uiLayoutUtils.disableValidationIcons(this.standardView);
        }
        if (this.isFromUIConfig && this.cmTypeDomain) {
            [ ...this.adminDrawerView,
                ...this.engineeringSectionView,
                ...this.standardView
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.cmTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.cmTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    openTaskPlanning(): void {
        this.navigate(['/app/changemanagement/cmtaskplan']);
    }

    openPersonApprovalGroupModal(): void {
        this.reassignFindForm.loadComponent().then((element) => {
            element.showPersonApprovalFindForm(false);
        });
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]): void {
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp) {
                this.cmRecord.owner = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.cmRecord.owner = selectedRows[0].loginId;
            }
            this.dataModified();
        }
    }

    // TipQaUIElement's ngClickEvent has only first two params (event and element)
    // cmProcessingGrid's click event has all three params
    openDmNumberFindForm(event: Event, element: TipQaUiElement, processingGridRowIndex?: number): void {
        if (this.isFindFormValidlyOpenedFromInputField(processingGridRowIndex)) {
            this.dmNumberFindFormParams = {};
            this.dmNumberFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        } else if (this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            this.dmNumberFindFormParams = { 'dmStatus': 'REL', 'filterNullCmRecordPk': true };
            this.dmNumberFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    dmNumberFindFormGridClickOK(selectedRows: FindFormDmNumberRecordDTO[]): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0]) {
            if (this.currentProcessingGridRecordIndex >= 0) {
                this.setProcessingGridRowValuesFromFindForm(selectedRows[0], [ 'dmsn', 'dmStatus', 'docRev', 'dmCategory' ], [ 'dmNum', 'dmStatus', 'docRev', 'dmCategoryCode' ]);
            } else {
                this.cmRecord.dmNum = selectedRows[0].dmsn;
                this.cmRecord.dmStatus = selectedRows[0].dmStatus;
                this.dataModified();
            }
        }
    }

    // TipQaUIElement's ngClickEvent has only first two params (event and element)
    // cmProcessingGrid's click event has all three params
    openNcNumberFindForm(event: Event, element: TipQaUiElement, processingGridRowIndex?: number): void {
        if (this.isFindFormValidlyOpenedFromInputField(processingGridRowIndex) || this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            this.nonconformanceFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    nonconformanceFindFormGridClickOK(selectedRows: Nonconform[]): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0]) {
            if (this.currentProcessingGridRecordIndex >= 0) {
                this.setProcessingGridRowValuesFromFindForm(selectedRows[0], [ 'ncnumber', 'ncStatus' ], [ 'ncNum', 'ncStatus' ]);
            } else {
                this.cmRecord.ncNum = selectedRows[0].ncnumber;
                this.cmRecord.ncStatus = selectedRows[0].ncStatus;
                this.dataModified();
            }
        }
    }

    // TipQaUIElement's ngClickEvent has only first two params (event and element)
    // cmProcessingGrid's click event has all three params
    openCaNumberFindForm(event: Event, element: TipQaUiElement, processingGridRowIndex?: number): void {
        if (this.isFindFormValidlyOpenedFromInputField(processingGridRowIndex) || this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            this.correctiveActionFindForm.loadComponent().then(element => {
                element.showFindForm("CM");
            });
        }
    }

    correctiveActionFindFormGridClickOK(selectedRows: Correct[]): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0]) {
            if (this.currentProcessingGridRecordIndex >= 0) {
                this.setProcessingGridRowValuesFromFindForm(selectedRows[0], [ 'canumber', 'caStatus' ], [ 'caNum', 'caStatus' ]);
            } else {
                this.cmRecord.caNum = selectedRows[0].canumber;
                this.cmRecord.caStatus = selectedRows[0].caStatus;
                this.dataModified();
            }
        }
    }

    // TipQaUIElement's ngClickEvent has only first two params (event and element)
    // cmProcessingGrid's click event has all three params
    openChNumberFindForm(event: Event, element: TipQaUiElement, processingGridRowIndex?: number): void {
        if (this.isFindFormValidlyOpenedFromInputField(processingGridRowIndex) || this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            this.complaintFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    complaintFindFormGridClickOK(selectedRows: ChComplaintFindFormDTO[]): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0]) {
            if (this.currentProcessingGridRecordIndex >= 0) {
                this.setProcessingGridRowValuesFromFindForm(selectedRows[0], [ 'chnumber', 'chStatus' ], [ 'chNum', 'chStatus' ]);
            } else {
                this.cmRecord.chNum = selectedRows[0].chnumber;
                this.cmRecord.chStatus = selectedRows[0].chStatus;
                this.dataModified();
            }
        }
    }

    // TipQaUIElement's ngClickEvent has only first two params (event and element)
    // cmProcessingGrid's click event has all three params
    openChangeManagementFindForm(event: Event, element: TipQaUiElement, processingGridRowIndex?: number): void {
        if (this.isFindFormValidlyOpenedFromInputField(processingGridRowIndex) || this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            this.changeManagementFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    changeManagementFindFormGridClickOK(selectedRows: FindFormChangeManagementResponseDTO[]): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0]) {
            if (this.currentProcessingGridRecordIndex >= 0) {
                this.setProcessingGridRowValuesFromFindForm(selectedRows[0], [ 'cmnumber', 'cmStatus' ], [ 'cmNum', 'cmStatus' ]);
            } else {
                this.cmRecord.cmNum = selectedRows[0].cmnumber;
                this.cmRecord.cmNumStatus = selectedRows[0].cmStatus;
                this.dataModified();
            }
        }
    }

    // TipQaUIElement's ngClickEvent has only first two params (event and element)
    // cmProcessingGrid's click event has all three params
    openPartNumberFindForm(event: Event, element: TipQaUiElement, processingGridRowIndex?: number): void {
        if (this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            this.partNumberFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent): void {
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.setProcessingGridRowValuesFromFindForm(selectedRow[0], [ 'partNumber' ], [ 'partNumber' ]);
        }
    }

    isFindFormValidlyOpenedFromInputField(processingGridRowIndex?: number): boolean {
        return isNullOrUndefined(processingGridRowIndex) && !this.isViewOnlyForNewStatus();
    }

    isFindFormValidlyOpenedFromGridCell(processingGridRowIndex: number): boolean {
        return processingGridRowIndex >= 0 && (this.domain.processingGridDataEdited == false || processingGridRowIndex == this.currentProcessingGridRecordIndex) && this.canEditCmProcessingGrid();
    }

    populateDmStatus(): void {
        if (this.cmRecord && this.cmRecord.dmNum) {
            let params: FindFormDmNumberRequestDTO = {
                "dmsn":         this.cmRecord.dmNum,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.findDmNumberList(params).subscribe(data => {
                if (data.dmDocumentList && data.dmDocumentList.length > 0) {
                    this.cmRecord.dmStatus = data.dmDocumentList[0].dmStatus;
                }
            });
        }
    }

    populateNcStatus(): void {
        if (this.cmRecord && this.cmRecord.ncNum) {
            let params: FindFormNCRequestDTO = {
                "ncNumber":     this.cmRecord.ncNum,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.findNonconformanceListFindForm(params).subscribe(data =>{
                if (data.nonconformanceList && data.nonconformanceList.length > 0) {
                    this.cmRecord.ncStatus = data.nonconformanceList[0].ncStatus;
                }
            });
        }
    }

    populateCaStatus(): void {
        if (this.cmRecord && this.cmRecord.caNum) {
            let params: FindFormCorrectiveActionRequestDTO = {
                "caNumber":     this.cmRecord.caNum,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.findCorrectiveAction(params).subscribe(data =>{
                if (data.correctiveActionList && data.correctiveActionList.length > 0) {
                    this.cmRecord.caStatus = data.correctiveActionList[0].caStatus;
                }
            });
        }
    }

    populateChStatus(): void {
        if (this.cmRecord && this.cmRecord.chNum) {
            let params: ComplaintFindFormRequestDTO = {
                "chnumber":     this.cmRecord.chNum,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.findFormGetComplaintList(params).subscribe(data => {
                if (data.complaintList && data.complaintList.length > 0) {
                    this.cmRecord.chStatus = data.complaintList[0].chStatus;
                }
            });
        }
    }

    populateCmStatus(): void {
        if (this.cmRecord && this.cmRecord.cmNum) {
            let params: FindFormChangeManagementListRequestDTO = {
                "cmnumber":     this.cmRecord.cmNum,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.findChangeManagement(params).subscribe(data => {
                if (data.changeManagementList && data.changeManagementList.length > 0) {
                    this.cmRecord.cmNumStatus = data.changeManagementList[0].cmStatus;
                }
            });
        }
    }

    validateOwner(): void {
        if (this.cmRecord.owner) {
            let params: NcBaseDTO = {
                "loginId":      this.cmRecord.owner,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.validateAssignToData(params).subscribe(data => {
                if (data.message) {
                    if (data.message.includes("INVALID")) {
                        this.messageDialogBoxService.show(this.getVariMessage('THE_LOGIN_ID_OR_APPROVAL_GROUP_ENTERED_IS_NOT_VALID'), MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.cmRecord.owner = null;
                            setTimeout(() => {
                                $("#owner").trigger('focus');
                            }, 100);
                        });
                    }
                }
            });
        }
    }

    navigateToCorrectiveAction(): void {
        if (this.getUserCanViewPage(this, this.userData.menuAccessMap.CAfrmCaProcess1)) {
            let casn: number = getSnFromNumber(this.cmRecord.caNum);
            this.navigate(['/app/correctiveaction/caidentification'], { "casn": casn, "caReturnState": this.tipSharedService.stateInfoService.getCurrentState() });
        } else {
            this.messageDialogBoxService.show("NOT_AUTHORIZED_CA_NEW", MESSAGE_DIALOG_BOX.OK);
        }
    }

    setProcessingGridRowValuesFromFindForm(recordCopyFrom: any, copyFromFields: string[], copyToFields: string[]): void {
        this.currentProcessingGridRecordIndex = this.cmProcessingGridData.findIndex(row => row.cmEngChngReqRelPk == this.currentProcessingGridRecord.cmEngChngReqRelPk);
        if (recordCopyFrom && copyFromFields && copyFromFields.length > 0) {
            for (let i = 0; i < copyFromFields.length; ++i) {
                let copyFrom: string = copyFromFields[i];
                let copyTo: string = copyToFields[i];
                this.cmProcessingGridData[this.currentProcessingGridRecordIndex][copyTo] = recordCopyFrom[copyFrom];
            }

            let datagrid = this.cmProcessingGrid.getGridInstance();
            datagrid.refresh();
            datagrid.repaint();

            this.processingGridDataModified();
        }
    }

    showCmProcessingGrid(): boolean {
        return this.domain.getCmType() && this.domain.getCmType().cmStyle == 'engineeringChangeRequest';
    }

    canEditCmProcessingGrid(): boolean {
        return !this.isProcessingViewOnly() && this.isCmStatusWp();
    }

    initCmProcessingGrid(): void {
        if (this.showCmProcessingGrid()) {
            this.cmProcessingGridHelper = new GridHelper(this.angularDataService, this.cmProcessingGridContainer, this.cmProcessingGridGenericName, this.cmProcessingGrid.getGridInstance());
            this.cmProcessingGridConfig = this.getCmProcessingGridConfig();
            this.cmProcessingGridData = [];
            this.clearGridSelection();
            this.loadCmProcessingGridList();
        }
    }

    processingGridDataModified(): void {
        this.domain.processingGridDataEdited = true;
        this.lockCm(this.cmRecord.cmsn);
    }

    getCmProcessingGridConfig(): TipGridConfig<CmEngChngReqRelDTO> {
        let upperCaseColumns: string[] = [ "oldRev", "newRev" ];
        let gridConfig = GridComponent.getGridDefaultConfig(this.cmProcessingGridContainer);
        gridConfig.columns = this.cmProcessingService.getCmProcessingGridColumns(this, this.lang());

        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit};
        gridConfig.height = 400;

        let uiLayoutUtilsOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            uiLayoutUtilsOnContentReady(e);
            if (this.cmProcessingGridData.length > 0) {
                let selectedKeys: CmEngChngReqRelDTO[] = e.component.getSelectedRowKeys();
                if (selectedKeys.length == 0 && this.currentProcessingGridRecordIndex < 0) {
                    e.component.selectRowsByIndexes([0]);
                    this.currentProcessingGridRecordIndex = 0;
                    this.currentProcessingGridRecord = this.cmProcessingGridData[this.currentProcessingGridRecordIndex];
                } else {
                    e.component.selectRowsByIndexes([this.currentProcessingGridRecordIndex]);
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                let isFilterOrSortChanged: boolean = this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    this.filter = newFilter;
                    this.sortOptions = newSortOptions;
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };

        // let uiLayoutUtilsOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            // uiLayoutUtilsOnRowScroll(e);
            
            if (this.domain.processingGridDataEdited == false) {
                this.currentProcessingGridRecordIndex = this.cmProcessingGridData.indexOf(e.selectedRowsData[0]);
                this.currentProcessingGridRecord = this.cmProcessingGridData[this.currentProcessingGridRecordIndex];
            } else {
                e.component.selectRows([this.currentProcessingGridRecord], false);
            }
        };

        gridConfig.onCellClick = (e) => {
            if (this.domain.processingGridDataEdited == false) {
                if (e.data) {
                    this.currentProcessingGridRecordIndex = this.cmProcessingGridData.indexOf(e.data);
                    this.currentProcessingGridRecord = e.data;
                    e.component.selectRows([this.currentProcessingGridRecord], false);
                }
                this.currentProcessingGridOriginalRecord = lodash.cloneDeep(this.currentProcessingGridRecord);
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            e.editorOptions.onValueChanged = (args) => {
                if (upperCaseColumns.includes(e.dataField)) {
                    args.value = args.value.toUpperCase();
                }
                e.row.data[e.dataField] = args.value;
                this.processingGridDataModified();
            };
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index: number = this.cmProcessingGridData.indexOf(e.data);
            if (this.domain.processingGridDataEdited == true && index != this.currentProcessingGridRecordIndex) {
                e.cancel = true;
            }
        };
        
        gridConfig.onCellPrepared = (e: CellPreparedEvent) =>{
            if (e.rowType == "data") {
                if (e.column.dataField === 'changeClassification') {
                    if (isNullOrEmpty(e.value) && this.domain.getCmType() && this.domain.getCmType().reqChangeClassification == 'T') {
                        $(e.cellElement).addClass('tip-red-background');
                    } else {
                        $(e.cellElement).removeClass('tip-red-background');
                    }
                } else if (e.column.dataField === 'category') {
                    if (isNullOrEmpty(e.value) && this.domain.getCmType() && this.domain.getCmType().reqCategoryCode == 'T') {
                        $(e.cellElement).addClass('tip-red-background');
                    } else {
                        $(e.cellElement).removeClass('tip-red-background');
                    }
                } else if (e.column.dataField === 'changeDisposition') {
                    if (isNullOrEmpty(e.value) && this.domain.getCmType() && this.domain.getCmType().forceChangeDisposition == 'T') {
                        $(e.cellElement).addClass('tip-red-background');
                    } else {
                        $(e.cellElement).removeClass('tip-red-background');
                    }
                } else if (e.column.dataField === 'changeEffectivity') {
                    if (isNullOrEmpty(e.value) && this.domain.getCmType() && this.domain.getCmType().reqChangeEffectivity == 'T') {
                        $(e.cellElement).addClass('tip-red-background');
                    } else {
                        $(e.cellElement).removeClass('tip-red-background');
                    }
                }
            }
        };

        gridConfig.stateStoring = this.cmProcessingGridHelper.initGridStateStoring(this.gridSettings);
        gridConfig.toolbar = this.cmProcessingGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    clearGridSelection(): void {
        this.currentProcessingGridRecord = null;
        this.currentProcessingGridRecordIndex = -1;
        let dataGrid = this.cmProcessingGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys: CmEngChngReqRelDTO[] = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    getElementIdList(): number[] {
        let elementIdList: number[] = [];
        if (this.lookUpUIElementById) {
            for (let key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById.get(key).elementId as number);
                }
            }
        }
        return elementIdList;
    }

    loadCmProcessingGridList(): void {
        let elementIdList: number[] = this.getElementIdList();

        if (this.cmRecord && this.cmRecord.cmsn) {
            let params: CmEngChngReqRelListRequestDTO = {
                "cmsn":          this.cmRecord.cmsn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    this.name,
                "elementIdList": elementIdList
            };

            this.cmProcessingService.getCmProcessingGridList(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.cmEngChngReqRelList) {
                    this.cmProcessingGridData = data.cmEngChngReqRelList;
                    this.addCustomElementDataToCmProcessingGridRecords();
                    this.addCustomElementColumnsToCmProcessingGrid();
                }
            });
        }
    }

    saveCmProcessingRelationChanges(): void {
        let record: CmEngChngReqRelDTO = lodash.cloneDeep(this.currentProcessingGridRecord);
        let params: CmEngChngReqRelSaveDeleteRequestDTO = {
            "cmEngChngReqRel": this.prepareProcessingRecordCustomElementDataBeforeSave(record),
            "businessUnit":    this.userData.businessUnit
        };

        this.cmProcessingService.saveDeleteCmEngChngReqRel(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.cmEngChngReqRel) {
                let index: number = this.cmProcessingGridData.indexOf(this.currentProcessingGridRecord);
                if (index != -1) {
                    this.cmProcessingGridData[index] = data.cmEngChngReqRel;
                }
                this.clearFlags();
                this.addCustomElementDataToCmProcessingGridRecords();
            }
        });
    }

    openDeleteRelationConfirmation(): void {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteCmProcessingRelationRecord();
            }
        });
    }

    deleteCmProcessingRelationRecord(): void {
        let record: CmEngChngReqRelDTO = lodash.cloneDeep(this.currentProcessingGridRecord);
        let params: CmEngChngReqRelSaveDeleteRequestDTO = {
            "cmEngChngReqRel": this.prepareProcessingRecordCustomElementDataBeforeSave(record),
            "businessUnit":    this.userData.businessUnit,
            "isDeleting":      "T"
        };

        this.cmProcessingService.saveDeleteCmEngChngReqRel(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    getSelectedRow(dataGrid: DxDataGrid) {
        let selectedRow = dataGrid.getSelectedRowsData();
        return selectedRow;
    }

    getSelectedRowIndex(dataGrid: DxDataGrid): number {
        let selectedKey = this.getSelectedRow(dataGrid);
        return  dataGrid.getRowIndexByKey(selectedKey);
    }

    removeFromRelationGrid(): void {
        if (this.cmProcessingGridData && this.cmProcessingGridData.length > 0) {
            let index: number = this.cmProcessingGridData.indexOf(this.currentProcessingGridRecord);
            if (index != -1) {
                this.cmProcessingGridData.splice(index, 1);
                if (this.cmProcessingGridData.length > 0) {
                    let dataGrid = this.cmProcessingGrid.getGridInstance();
                    let selectedIndex: number = this.getSelectedRowIndex(dataGrid);
                    if (selectedIndex > 0) {
                        selectedIndex--;
                    }
                    dataGrid.selectRowsByIndexes([selectedIndex]);
                } else {
                    this.currentProcessingGridRecordIndex = -1;
                    this.currentProcessingGridRecord = null;
                }
            }
        }
    }

    addNewRecordIntoProcessingGrid(): void {
        this.isCreatingNewGridRecord = true;
        this.processingGridDataModified();

        let nullFields: string[] = [
            "partNumber", "newRevision", "oldRevision", "dmNum", "dmStatus", "docRev", "ncNum", "caNum", "chNum", "cmNum",
            "whoModified", "dateModified"
        ];

        let newRecord: CmEngChngReqRelDTO = {
            "cmEngChngReqRelPk": 0,
            "cmsn":              this.cmRecord.cmsn,
            "businessUnit":      this.userData.businessUnit
        };

        nullFields.forEach(field => newRecord[field] = null);

        let elementIdList: number[] = this.getElementIdList();
        elementIdList.forEach(elementId => {
            newRecord[elementId] = null;
        });

        this.cmProcessingGridData.push(newRecord);
        this.currentProcessingGridRecord = newRecord;
        this.currentProcessingGridRecordIndex = this.cmProcessingGridData.length - 1;
        let dataGrid = this.cmProcessingGrid.getGridInstance();
        dataGrid.selectRows([this.currentProcessingGridRecord], false);
    }

    cancelProcessingGridChanges(): void {
        if (this.isCreatingNewGridRecord) {
            this.cmProcessingGridData.splice(this.cmProcessingGridData.length - 1, 1);
            if (this.cmProcessingGridData.length > 0) {
                this.currentProcessingGridRecordIndex = 0;
                let dataGrid = this.cmProcessingGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.currentProcessingGridRecordIndex]);
            } else {
                this.currentProcessingGridRecordIndex = -1;
                this.currentProcessingGridRecord = null;
            }
        } else {
            this.currentProcessingGridRecord = this.currentProcessingGridOriginalRecord;
            this.cmProcessingGridData[this.currentProcessingGridRecordIndex] = this.currentProcessingGridOriginalRecord;
        }

        this.clearFlags();
    }

    clearFlags(): void {
        this.isCreatingNewGridRecord = false;
        this.domain.processingGridDataEdited = false;
        this.unlockCm(this.cmRecord.cmsn);
    }

    addCustomElementDataToCmProcessingGridRecords(): void {
        let elementIds: number[] = this.getElementIdList();
        for (let i = 0; i < this.cmProcessingGridData.length; i++) {
            elementIds.forEach(key => {
                switch (this.lookUpUIElementById.get(key).elementType) {
                    case 'input':
                    case 'checkbox':
                    case 'dropdown':
                        this.cmProcessingGridData[i][key] = this.cmProcessingGridData[i].customElementDataMap[key].textValue;
                        break;
                    case 'number':
                        this.cmProcessingGridData[i][key] = this.cmProcessingGridData[i].customElementDataMap[key].numberValue;
                        break;
                    case 'date':
                        this.cmProcessingGridData[i][key] = this.cmProcessingGridData[i].customElementDataMap[key].dateValue;
                        break;
                    default:
                        break;
                }
            });
        }
    }

    addCustomElementColumnsToCmProcessingGrid(): void {
        let dataGrid = this.cmProcessingGrid.getGridInstance();
        let columns: TipGridColumn[] = this.cmProcessingService.getCmProcessingGridColumns(this, this.lang());

        let elementIdList: number[] = this.getElementIdList();
        elementIdList.forEach(key => {
            let columnObj = {};
            switch (this.lookUpUIElementById.get(key).elementType) {
                case 'input':
                    columnObj = {
                        "alignment":    'center',
                        "minWidth":     120,
                        "dataField":    this.lookUpUIElementById.get(key).elementId.toString(),
                        "caption":      this.lookUpUIElementById.get(key).label,
                        "allowEditing": this.canEditCmProcessingGrid(),
                        "visible":      true
                    };
                    break;
                case 'number':
                    columnObj = {
                        "alignment":    'center',
                        "minWidth":     120,
                        "dataType":     'number',
                        "dataField":    this.lookUpUIElementById.get(key).elementId.toString(),
                        "caption":      this.lookUpUIElementById.get(key).label,
                        "allowEditing": this.canEditCmProcessingGrid(),
                        "visible":      true
                    };
                    break;
                case 'date':
                    columnObj = {
                        "alignment":    'center',
                        "minWidth":     120,
                        "dataType":     'date',
                        "dataField":    this.lookUpUIElementById.get(key).elementId.toString(),
                        "caption":      this.lookUpUIElementById.get(key).label,
                        "allowEditing": this.canEditCmProcessingGrid(),
                        "visible":      true
                    };
                    break;
                case 'dropdown':
                    columnObj = {
                        "alignment":    'center',
                        "minWidth":     120,
                        "dataField":    this.lookUpUIElementById.get(key).elementId.toString(),
                        "caption":      this.lookUpUIElementById.get(key).label,
                        "allowEditing": this.canEditCmProcessingGrid(),
                        "visible":      true,
                        "lookup":       {
                            "dataSource": this.lookUpUIElementById.get(key).dropdownselection
                        }
                    };
                    break;
                case 'checkbox':
                    columnObj = {
                        "alignment":          'center',
                        "minWidth":           120,
                        "dataType":           'boolean',
                        "dataField":          this.lookUpUIElementById.get(key).elementId.toString(),
                        "caption":            this.lookUpUIElementById.get(key).label,
                        "allowEditing":       this.canEditCmProcessingGrid(),
                        "visible":            true,
                        "calculateCellValue": (data) => {
                            let cellvalue: boolean = (data[key] == 'T' || data[key] == true) ? true : false;
                            return cellvalue;
                        }
                    };
                    break;
                default:
                    break;
            }
            let editorOptions: any = {};
            if (!isNullOrUndefined(this.lookUpUIElementById.get(key).maxlength)) {
                editorOptions.maxLength = this.lookUpUIElementById.get(key).maxlength;
            }
            if (!isNullOrUndefined(this.lookUpUIElementById.get(key).numMinValue)) {
                editorOptions.min = Number(this.lookUpUIElementById.get(key).numMinValue);
            }
            if (!isNullOrUndefined(this.lookUpUIElementById.get(key).numMaxValue)) {
                editorOptions.max = Number(this.lookUpUIElementById.get(key).numMaxValue);
            }
            if (columnObj) {
                if (!objectIsEmpty(editorOptions)) {
                    columnObj = {
                        ...columnObj,
                        "editorOptions": editorOptions
                    };
                }
                columns.push(columnObj);
            }
        });

        let state = dataGrid.state();
        dataGrid.option("columns", columns as Column[]);
        dataGrid.state(state);
        dataGrid.refresh();
    }

    prepareProcessingRecordCustomElementDataBeforeSave(record: CmEngChngReqRelDTO): CmEngChngReqRelDTO {
        if (!record.customElementDataMap) {
            record.customElementDataMap = new Map();
        }
        let elementIds: number[] = this.getElementIdList();
        elementIds.forEach(key => {
            if (!record.customElementDataMap[key]) {
                record.customElementDataMap[key] = {};
            }
            switch (this.lookUpUIElementById.get(key).elementType) {
                case 'input':
                case 'dropdown':
                    record.customElementDataMap[key].textValue = record[key];
                    break;
                case 'checkbox':
                    record.customElementDataMap[key].textValue = (record[key] == true || record[key] == 'T') ? 'T' : 'F';
                    break;
                case 'number':
                    record.customElementDataMap[key].numberValue = record[key];
                    break;
                case 'date':
                    record.customElementDataMap[key].dateValue = dateToFrmtDateDetailedWithoutAmPm(record[key], true);
                    break;
                default:
                    break;
            }
            record.customElementDataMap[key].screenName = this.name;
            record.customElementDataMap[key].businessUnit = this.userData.businessUnit;
            record.customElementDataMap[key].elementId = this.lookUpUIElementById.get(key).elementId;
            record.customElementDataMap[key].guiElementsFk = this.lookUpUIElementById.get(key).guiElementsPk;
        });
        return record;
    }

    setRequiredCustomElementFieldLabelForWarning(key: number, value: any): void {
        if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isRequired && isNullOrEmptyZeroAsNotNull(value)) {
            let message = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD").replace("%1%", this.lookUpUIElementById.get(key).label);
            if (!this.validationWarningMessage.includes(message)) {
                this.validationWarningMessage += message + '\n';
            }
        }
    }

    validateGridRequiredCustomFields(record: CmEngChngReqRelDTO): void {
        let elementIds: number[] = this.getElementIdList();
        elementIds.forEach(id => {
            if (this.lookUpUIElementById.get(id).elementType != 'checkbox') {
                this.setRequiredCustomElementFieldLabelForWarning(id, record[id]);
            }
        });
    }

    validateGridRequiredNonCustomFields(record: CmEngChngReqRelDTO): void {
        let fieldsToValidate = [
            { 'field': 'changeClassification', 'typeParam': 'reqChangeClassification', 'lang': 'CHANGE_CLASSIFICATION' },
            { 'field': 'category', 'typeParam': 'reqCategoryCode', 'lang': 'CATEGORY_CODE' },
            { 'field': 'changeDisposition', 'typeParam': 'forceChangeDisposition', 'lang': 'CHANGE_DISPOSITION' },
            { 'field': 'changeEffectivity', 'typeParam': 'reqChangeEffectivity', 'lang': 'CHANGE_EFFECTIVITY' }
        ];

        let cmType: CmTypeHist = this.domain.getCmType();

        fieldsToValidate.forEach(element => {
            if (isNullOrEmptyString(record[element.field]) && cmType && cmType[element.typeParam] == 'T') {
                let message = this.getVariMessage("ENTER_VALID_VARIABLE").replace("%1%", this.getVariMessage(element.lang));
                this.validationWarningMessage += message + '\n';
            }
        });
    }

    clearProcessingGridFieldsValues(processingGridRowIndex: number, columnFieldName: string): void {
        if (this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            if (!this.domain.processingGridDataEdited) {
                this.changeRowSelectionByIndex(processingGridRowIndex);
                this.setCurrentProcessingGridOriginalRecord();
            }
            let copyFromFields: string[] = [];
            let copyToFields: string[] = [];
            switch (columnFieldName) {
                case 'dmNum':
                    copyFromFields = [ 'dmsn', 'dmStatus', 'docRev', 'dmCategory' ];
                    copyToFields = [ 'dmNum', 'dmStatus', 'docRev', 'dmCategoryCode' ];
                    break;
                case 'ncNum':
                    copyFromFields = [ 'ncnumber', 'ncStatus' ];
                    copyToFields = [ 'ncNum', 'ncStatus' ];
                    break;
                case 'caNum':
                    copyFromFields = [ 'canumber', 'caStatus' ];
                    copyToFields = [ 'caNum', 'caStatus' ];
                    break;
                case 'chNum':
                    copyFromFields = [ 'chnumber', 'chStatus' ];
                    copyToFields = [ 'chNum', 'chStatus' ];
                    break;
                case 'cmNum':
                    copyFromFields = [ 'cmnumber', 'cmStatus' ];
                    copyToFields = [ 'cmNum', 'cmStatus' ];
                    break;
                default:
                    break;
            }
            this.setProcessingGridRowValuesFromFindForm({}, copyFromFields, copyToFields);
        }
    }

    setCurrentProcessingGridOriginalRecord(): void {
        this.currentProcessingGridOriginalRecord = lodash.cloneDeep(this.currentProcessingGridRecord);
    }

    changeRowSelectionByIndex(processingGridRowIndex: number): void {
        let dataGrid = this.cmProcessingGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.selectRowsByIndexes([processingGridRowIndex]);
            this.currentProcessingGridRecord = this.cmProcessingGridData[processingGridRowIndex];
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
        }
    }

    clearSearchableInputWithStatusField(event: Event, element: TipQaUiElement): void {
        if ((element.dataSource[element.bindValue] || element.dataSource[element.bindValue2])
                && this.isFindFormValidlyOpenedFromInputField()) {
            element.dataSource[element.bindValue] = "";
            element.dataSource[element.bindValue2] = "";
            this.dataModified();
        }
    }

    clearGridData(): void {
        this.cmProcessingGridData = [];
        this.currentProcessingGridRecord = null;
        this.currentProcessingGridOriginalRecord = null;
        this.currentProcessingGridRecordIndex = -1;
        this.domain.processingGridDataEdited = false;
        this.isCreatingNewGridRecord = false;
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            // First update all attachment bars with prevAttachGrp
            this.domain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.domain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp
                };
            });

            // Then update specific bars with additionalDmWhereUsedData
            let processingCommentAttach = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList, "processingComment");
            if (processingCommentAttach) {
                const idx = this.domain.allAttachmentBarComponents.indexOf(processingCommentAttach);
                if (idx !== -1) {
                    this.domain.allAttachmentBarSettings[idx] = {
                        ...this.domain.allAttachmentBarSettings[idx],
                        attachmentGrp: this.cmRecord.processingAttachGrp,
                        additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.cmRecord.cmPn,
                            null, "Processing Comments", this.cmRecord.cmsn)
                    };
                }
            }

            let changeDescCommentAttach = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList, "changeDescComment");
            if (changeDescCommentAttach) {
                const idx = this.domain.allAttachmentBarComponents.indexOf(changeDescCommentAttach);
                if (idx !== -1) {
                    this.domain.allAttachmentBarSettings[idx] = {
                        ...this.domain.allAttachmentBarSettings[idx],
                        attachmentGrp: this.cmRecord.changeDescAttachGrp,
                        additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.cmRecord.cmPn,
                            null, "Change Description", this.cmRecord.cmsn)
                    };
                }
            }

            let reasonForChangeCommentAttach = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList, "reasonForChangeComment");
            if (reasonForChangeCommentAttach) {
                const idx = this.domain.allAttachmentBarComponents.indexOf(reasonForChangeCommentAttach);
                if (idx !== -1) {
                    this.domain.allAttachmentBarSettings[idx] = {
                        ...this.domain.allAttachmentBarSettings[idx],
                        attachmentGrp: this.cmRecord.reasonChangeAttachGrp,
                        additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.cmRecord.cmPn,
                            null, "Reason For Change", this.cmRecord.cmsn)
                    };
                }
            }

            this.getAllAttachments();

            // Update element references with complete settings
            // This ensures tip-qa-ui receives updated data when input signal triggers
            if (processingCommentAttach) {
                const idx = this.domain.allAttachmentBarComponents.indexOf(processingCommentAttach);
                if (idx !== -1) {
                    this.updateElementAttachmentSettings("processingComment", this.domain.allAttachmentBarSettings[idx]);
                }
            }
            if (changeDescCommentAttach) {
                const idx = this.domain.allAttachmentBarComponents.indexOf(changeDescCommentAttach);
                if (idx !== -1) {
                    this.updateElementAttachmentSettings("changeDescComment", this.domain.allAttachmentBarSettings[idx]);
                }
            }
            if (reasonForChangeCommentAttach) {
                const idx = this.domain.allAttachmentBarComponents.indexOf(reasonForChangeCommentAttach);
                if (idx !== -1) {
                    this.updateElementAttachmentSettings("reasonForChangeComment", this.domain.allAttachmentBarSettings[idx]);
                }
            }

            // Use new method with settings directly (avoids timing issues)
            if (this.domain.allAttachmentBarSettings.length > 0) {
                TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                    this.domain.allAttachmentBarSettings,
                    this.domain.allAttachmentBarComponents[0].attachmentService,
                    this.domain.allAttachmentBarComponents[0].lang()
                );
            }
        }
    }

    /**
     * Helper method to update element's attachmentSettings reference in view arrays
     * Searches through engineeringSectionView and standardView to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        const allViews = [
            this.engineeringSectionView,
            this.standardView
        ];

        // Search across all view arrays to find the element
        for (const viewArray of allViews) {
            if (!viewArray) continue; // Skip null/undefined arrays

            const elementIndex = viewArray.findIndex(e => e && e.id === elementId);
            if (elementIndex !== -1) {
                // Found the element - update it with new settings
                viewArray[elementIndex] = {
                    ...viewArray[elementIndex],
                    attachmentSettings: newSettings
                };
                return; // Element updated, exit
            }
        }

        // Element not found in any view - log warning for debugging
        console.warn(`updateElementAttachmentSettings: Element "${elementId}" not found in any view array`);
    }
}

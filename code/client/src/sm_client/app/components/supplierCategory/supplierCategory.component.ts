import { RouterModule } from '@angular/router';'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SupplierCategoryService } from './supplierCategory.service';
import { SupplierCategoryDomain } from './supplierCategory.domain';
import { SupplierCategoryCommonController } from './supplierCategoryCommon.controller';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { hideModal, openTabFunction, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import dxHtmlEditor, { Properties } from 'devextreme/ui/html_editor';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationService/localizationService.type';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { DuplicateSrCategoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/duplicateSrCategoryResponseDTO.model';
import { SrCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryRequestDTO.model';
import { SrCategoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryResponseDTO.model';
import { SrCategoryDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryDTO.model';
import { SrCategoryUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryUpdateRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { SrCategoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryListRequestDTO.model';
import { isNullOrEmptyString, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import dxDataGrid, { ContentReadyEvent, EditingStartEvent, InitNewRowEvent, RowClickEvent, RowInsertedEvent, RowInsertingEvent, RowRemovedEvent, RowRemovingEvent, RowUpdatedEvent, RowUpdatingEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { GDispositionCodeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gDispositionCodeResponseDTO.model';
import { SrQICCodes } from 'src/sm_client/app/common/dataservice/domain/srQICCodes.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { SrSetupHist } from 'src/sm_client/app/common/dataservice/domain/srSetupHist.model';
import { SrQicWeights } from 'src/sm_client/app/common/dataservice/domain/srQicWeights.model';
import { SrNcScale } from 'src/sm_client/app/common/dataservice/domain/srNcScale.model';
import { SrDelScale } from 'src/sm_client/app/common/dataservice/domain/srDelScale.model';
import { SrPoScale } from 'src/sm_client/app/common/dataservice/domain/srPoScale.model';
import { SrSetup } from 'src/sm_client/app/common/dataservice/domain/srSetup.model';
import { firstValueFrom } from '../../utils/observableUtils';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { CleanUpEvents, StateTransitionInfo } from '../baseComponent.controller';
import { EventInfo } from 'devextreme/events';
import { DownloadModuleTypeSettingsComponent } from '../downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { getAdditionalDmWhereUsedData } from '../../utils/tipUtils';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'supplier-category',
    templateUrl: './supplierCategory.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        TipAttachmentBarComponent,
        DownloadModuleTypeSettingsComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        LanguageOptionsComponent,
        TipAttributeDirectivesModule
    ]
})
export class SupplierCategoryComponent extends SupplierCategoryCommonController  implements OnInit, OnDestroy {
    goingToState: string;
    uiConfigTabActive: boolean;
    isSrCategroyUpdated: boolean;
    isCategoryUpdating: boolean;
    isCategoryDeleting: boolean;
    isNcScaleUpdating: boolean;
    isRecScaleUpdating: boolean;
    isPoScaleUpdating: boolean;
    isQicWeightsUpdating: boolean;
    isCommentsUpdating: boolean;
    isAttachmentUpdating: boolean;
    insertingNewRow: boolean;
    shouldPreventProcessError: boolean;
    updatePnCert: boolean;
    errorWindowDirector: string;
    lastCheckedSupplierCategory: string;
    UpdateWarningMessage: string;
    loginIdFindFromData: string;
    srCategoryRevision: number;
    dupplicateCategoryResponse: DuplicateSrCategoryResponseDTO;
    srCategorySpecificData: SrCategoryResponseDTO;

    // listTab
    categoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    categoryListGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    categoryListGridConfig: TipGridConfig<SrCategoryDTO>;
    categoryListGridHelper: GridHelper;
    categoryListGridDataSource: TipGridDataSource<SrCategoryDTO>;

    // generalTab
    srCategory: string;
    srCategoryDesc: string;
    calcActiveOrCal: string;
    dormantInactiveMonths: number;
    srCertFromSmPn: string;
    srCategoryRevisionBy: string;
    srCategoryDateRevised: string;
    defaultInternalContact1: string;
    defaultInternalContact2: string;
    certCreditAmount: number;
    certCreditPercnt: number;
    bidcalcUseRate: string;
    useInSkipLot: string;
    useInSkipLotOriginal: string;
    setResetCategoryForSkipLot: boolean;
    setOrResetFlag: string;
    skipLotRequiredRating: number;
    skipLotUseRating: string;
    skipFrequency: number;
    qualLotsReq: number;
    overrideDays: number;
    lowRatingDisableSkipLot: string;
    lowRatingResetQualLots: string;
    carryoverForNoActiv: string;
    valueForNoActiv: number;
    carryoverForNoRecpt: string;
    valueForNoRecpt: number;
    caStatusRate: string;
    useCaCcaCode: string;
    ncAllowNegative: string;
    activeOrCalendarMonths: Record<string, string>;
    certValue: Record<string, string>;
    ratingOptions: Record<string, string>;
    SkipLotRatingOptions: Record<string, string>;
    integrateSmPartStatusDm: string;

    // correctiveActionTab
    caPoints: number;
    caLatePoints: number;
    caLateFlwPnts: number;
    includeLateTasks: string;
    caStatusRates: Record<string, string>;

    // receivingTab
    recDeliveryGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    recDeliveryGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    recDeliveryScaleGridConfig: TipGridConfig<SrDelScale>;
    recDeliveryScaleData: SrDelScale[];
    winOrScaleDel: string;
    recPurchaseTypes: string;
    riWeightPieces: number;
    riWeightLots: number;
    riDelivPieces: number;
    riDelivLots: number;
    earlyShipDays: number;
    lateShipDays: number;
    useRecDateScheduled: string;
    useRecDatePromised: string;
    useRecDateMRP: string;
    nullDateOntime: string;
    qualUsesDateRec: string;
    useWorkDays: string;
    RateMethod: Record<string, string>;
    checkForDupInRecScale: (options: any) => boolean;

    // nonconformanceTab
    ncScaleGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    ncScaleGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    ncScaleGridConfig: TipGridConfig<SrNcScale>;
    ncScaleData: SrNcScale[];
    ncScaleGridHelper: GridHelper;
    ncWeightPieces: number;
    ncWeightLots: number;
    useNcScales: string;
    includeDpmoCalc: string;
    alwNcpcsGtNcqty: string;
    ncDispositionCodes: GDispositionCodeResponseDTO[];
    checkForDupInNcScale: (options: any) => boolean;

    // blendedRatingTab
    receivingDeliveryWeight: number;
    poLineDeliveryWeight: number;
    qualitativeAnalysisWeight: number;
    qriQual: number;
    finalNcRatingWeight: number;
    qca: number;
    dpmoWeight: number;
    rriDel: number;
    poLineDeliveryWeightOverall: number;
    qualitativeAnalysisWeightOverall: number;
    rriQual: number;
    finalNcRatingWeightOverall: number;
    rca: number;
    dpmoWeightOverall: number;
    deliveryTotal: number;
    qualityTotal: number;
    overallTotal: number;

    // validationTab
    pnValidate: string;
    capabilityValidate: string;
    vendorTypeValidate: string;
    commodityValidate: string;
    partStatusEffectiveFrom: string;
    partStatusEffectiveTo: string;
    partNumberValidations: string[];
    capabilityValidations: string[];
    commodityCodeValidations: string[];
    parentVNumberValidate: string;
    lockParentVNumberFld: string;
    surveyByValidate: string; 

    // reportingTab
    ratingAlertUser: string;
    alertRatingPercnt: number;
    alertUseRate: string;
    gblDlvrPrfmTrgt: number;
    gblQltyPrfmTrgt: number;
    alertUseRateOptions: Record<string, string>;

    // poTab
    poDeliveryGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    poDeliveryGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    poDeliveryGridConfig: TipGridConfig<SrPoScale>;
    poDeliveryScaleData: SrPoScale[];
    poDeliveryGridHelper: GridHelper;
    poRateMethod: string;
    poPurchaseTypes: string;
    poEarlyShipDays: number;
    poLateShipDays: number;
    usePoDateScheduled: string;
    usePoDatePromised: string;
    usePoDateMRP: string;
    poNullDateOntime: string;
    PoRateMethods: Record<string, string>;
    checkForDupInPoScale: (options: any) => boolean;

    // qualitativeTab
    qicWeightsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    qicWeightsGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    qicWeightsGridConfig: TipGridConfig<SrQicWeights>;
    qicWeightsData: SrQicWeights[];
    qicWeightsGridHelper: GridHelper;
    qiTotal: number;
    qualitativeQicCode: SrQICCodes[];
    checkForDupInQicWeights: (options: any) => boolean;

    // commentsTab
    comment: string;
    commentOriginal: string;
    commentsMtsn: number;
    commentAttachSettings: TipAttachmentSettings;
    prevAttachmentGrp: number;

    // historyTab
    historyGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    historyGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    historyGridConfig: TipGridConfig<SrSetupHist>;
    historyGridData: SrSetupHist[];
    historyGridHelper: GridHelper;
    historyAttachSettings: TipAttachmentSettings;
    historyCommentsData: string;

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }
	@ViewChild('recDeliveryGrid') recDeliveryGrid: GridComponent;
	@ViewChild('ncScaleGrid') ncScaleGrid: GridComponent;
	@ViewChild('poDeliveryGrid') poDeliveryGrid: GridComponent;
	@ViewChild('qicWeightsGrid') qicWeightsGrid: GridComponent;
	@ViewChild('historyGrid') historyGrid: GridComponent;
	@ViewChild('categoryListGrid') categoryListGrid: GridComponent;
    @ViewChild("commentsEditor") commentsEditor: DxHtmlEditorComponent;
    @ViewChild("historyCommentsEditor") historyCommentsEditor: DxHtmlEditorComponent;
    @ViewChild('commentAttachment') commentAttachment: TipAttachmentBarComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;
    
    constructor(supplierCategoryService: SupplierCategoryService, domain: SupplierCategoryDomain, tipSharedService: TipSharedService, private router: Router) {
        super('supplierCategory', domain, supplierCategoryService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.domain.isFromSuppplierUiConfig = false;
        this.srCategorySpecificData = {};
        this.partNumberValidations = [ "L", "V" ];
        this.capabilityValidations = [ "O", "L", "V" ];
        this.commodityCodeValidations = [ "O", "L", "V", "N" ];
        this.setLanguageAfterInit();
        this.initAttachmentBars();
        this.setAccess();
        this.recDeliveryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.REC_DELIVERY_GRID_CONTAINER;
        this.recDeliveryGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.REC_DELIVERY_GRID_GENERIC_NAME;
        this.ncScaleGridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_SCALE_GRID_CONTAINER;
        this.ncScaleGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_SCALE_GRID_GENERIC_NAME;
        this.poDeliveryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PO_DELIVERY_GRID_CONTAINER;
        this.poDeliveryGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PO_DELIVERY_GRID_GENERIC_NAME;
        this.qicWeightsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.QIC_WEIGHTS_GRID_CONTAINER;
        this.qicWeightsGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.QIC_WEIGHTS_GRID_GENERIC_NAME;
        this.historyGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_CATEGORY_HISTORY_GRID_CONTAINER;
        this.historyGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_CATEGORY_HISTORY_GRID_GENERIC_NAME;
        this.categoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_CATEGORY_LIST_GRID_CONTAINER;
        this.categoryListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_CATEGORY_LIST_GRID_GENERIC_NAME;

        if (!this.tipSharedService.stateInfoService.getCurrentState().includes("suppliercategoryuiconfig")) {
            $("#list").css("display", "block");
            $("#listTab").addClass("active").css("height", "40px");
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }

        // Check for duplicate fields in column when inserting or editing grid.
        this.checkForDupInNcScale = (options) => {
            let dupCount: SrNcScale[] = this.insertingNewRow ? this.ncScaleData?.filter(el => el.ncDisposition == options.value) : [];
            if (dupCount?.length > 0) {
                options.rule.message = this.getVariMessage('DUPLICATE_RECORD_IN_GRID');
                return false;
            }
            return true;
        };
        this.checkForDupInRecScale = (options) => {
            let dupCount: SrDelScale[] = this.insertingNewRow ? this.recDeliveryScaleData?.filter(el => el.daysEarlyLate == options.value) : [];
            if (dupCount?.length > 0) {
                options.rule.message = this.getVariMessage('DUPLICATE_RECORD_IN_GRID');
                return false;
            }
            return true;
        };
        this.checkForDupInQicWeights = (options) => {
            let dupCount: SrQicWeights[] = this.insertingNewRow ? this.qicWeightsData?.filter(el => el.qicCode == options.value) : [];
            if (dupCount?.length > 0) {
                options.rule.message = this.getVariMessage('DUPLICATE_RECORD_IN_GRID');
                return false;
            }
            return true;
        };
        this.checkForDupInPoScale = (options) => {
            let dupCount: SrPoScale[] = this.insertingNewRow ? this.poDeliveryScaleData?.filter(el => el.daysEarlyLate == options.value) : [];
            if (dupCount?.length > 0) {
                options.rule.message = this.getVariMessage('DUPLICATE_RECORD_IN_GRID');
                return false;
            }
            return true;
        };
    }

    ngOnDestroy(): void {
        this.domain.isFromSuppplierUiConfig = false;
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('suppliercategoryuiconfig')) {
            this.loadListGrid();
        }
        this.updateCategoryListGridDataSource();
        this.categoryListGridHelper = new GridHelper(this.angularDataService, this.categoryListGridContainer, this.categoryListGridGenericName, this.categoryListGrid.getGridInstance());
        this.ncScaleGridHelper = new GridHelper(this.angularDataService, this.ncScaleGridContainer, this.ncScaleGridGenericName, this.ncScaleGrid.getGridInstance());
        this.poDeliveryGridHelper = new GridHelper(this.angularDataService, this.poDeliveryGridContainer, this.poDeliveryGridGenericName, this.poDeliveryGrid.getGridInstance());
        this.qicWeightsGridHelper = new GridHelper(this.angularDataService, this.qicWeightsGridContainer, this.qicWeightsGridGenericName, this.qicWeightsGrid.getGridInstance());
        this.historyGridHelper = new GridHelper(this.angularDataService, this.historyGridContainer, this.historyGridGenericName, this.historyGrid.getGridInstance());
        this.categoryListGridConfig = this.listGetGridConfig();
        this.recDeliveryScaleGridConfig = this.getReceivingScaleFactorsGridConfig();
        this.ncScaleGridConfig = this.ncGetGridConfig();
        this.poDeliveryGridConfig = this.getPoScaleFactorsGridConfig();
        this.qicWeightsGridConfig = this.getQualitativeScaleFactorsGridConfig();
        this.historyGridConfig = this.getHistoryGridConfig();
        this.setCommentsEditorConfig();
    }

    setAccess() {
        this.validateUnAuthorizedAccess("SRfrmSrSetup468", "NOT_AUTH_ACCESS_SR_SETUP_WARNING_MESSAGE");
        if (this.userData?.menuAccessMap?.SRfrmSrSetup468?.accessType == "E") {
            this.domain.isSrSetupReadOnly = this.srCategorySpecificData?.supplierCategory?.businessUnit != this.userData.businessUnit;
            this.domain.isHeaderDisabled = false;
        } else {
            this.domain.isSrSetupReadOnly = true;
            this.domain.isHeaderDisabled = true;
        }
        this.commentAttachSettings.isViewOnly = this.domain.isSrSetupReadOnly;
    }

    createLocalizationService(): LocalizationService {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showMessageBox(message, MESSAGE_DIALOG_BOX.OK),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent("UI_CONFIG_LANGUAGE_CHANGED_BROADCAST");
            }
        };
        return this.domain.localizationService = new LocalizationService(this.tipSharedService, options);
    }

    isSelectingNewLanguageAllowed(): boolean {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showMessageBox("SAVE_DATA_WARNING", MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled(): boolean {
        return this.userData.isWebAdmin;
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService?.edited;
    }

    setLanguageAfterInit(): void {
        this.activeOrCalendarMonths = {
            "A": this.getVariMessage('ACTIVE'),
            "C": this.getVariMessage('CALENDAR'),
        };
        this.certValue = {
            "S": this.getVariMessage('SUPPLIER_MASTER'),
            "P": this.getVariMessage('PART_NUMBER'),
            "B": this.getVariMessage('BOTH')
        };
        this.RateMethod = {
            "Window": this.getVariMessage('WINDOW'),
            "Scale":  this.getVariMessage('SCALE')
        };
        this.PoRateMethods = {
            "":       "",
            "Window": this.getVariMessage('WINDOW'),
            "Scale":  this.getVariMessage('SCALE')
        };
        this.ratingOptions = {
            "O03": this.getVariMessage('OVERALL_3_MONTH'),
            "O06": this.getVariMessage('OVERALL_6_MONTH'),
            "O12": this.getVariMessage('OVERALL_12_MONTH'),
            "Q03": this.getVariMessage('QUALITY_3_MONTH'),
            "Q06": this.getVariMessage('QUALITY_6_MONTH'),
            "Q12": this.getVariMessage('QUALITY_12_MONTH'),
            "D03": this.getVariMessage('DELIVERY_3_MONTH'),
            "D06": this.getVariMessage('DELIVERY_6_MONTH'),
            "D12": this.getVariMessage('DELIVERY_12_MONTH')
        };
        this.SkipLotRatingOptions = {
            "O03": this.getVariMessage('OVERALL_3_MONTH'),
            "O06": this.getVariMessage('OVERALL_6_MONTH'),
            "O12": this.getVariMessage('OVERALL_12_MONTH'),
            "Q03": this.getVariMessage('QUALITY_3_MONTH'),
            "Q06": this.getVariMessage('QUALITY_6_MONTH'),
            "Q12": this.getVariMessage('QUALITY_12_MONTH'),
            "D03": this.getVariMessage('DELIVERY_3_MONTH'),
            "D06": this.getVariMessage('DELIVERY_6_MONTH'),
            "D12": this.getVariMessage('DELIVERY_12_MONTH')
        };

        this.alertUseRateOptions = {
            "O01": this.getVariMessage('OVERALL_1_MONTH'),
            "O03": this.getVariMessage('OVERALL_3_MONTH'),
            "O06": this.getVariMessage('OVERALL_6_MONTH'),
            "O12": this.getVariMessage('OVERALL_12_MONTH'),
            "Q01": this.getVariMessage('QUALITY_1_MONTH'),
            "Q03": this.getVariMessage('QUALITY_3_MONTH'),
            "Q06": this.getVariMessage('QUALITY_6_MONTH'),
            "Q12": this.getVariMessage('QUALITY_12_MONTH'),
            "D01": this.getVariMessage('DELIVERY_1_MONTH'),
            "D03": this.getVariMessage('DELIVERY_3_MONTH'),
            "D06": this.getVariMessage('DELIVERY_6_MONTH'),
            "D12": this.getVariMessage('DELIVERY_12_MONTH')
        };

        this.caStatusRates = {
            "WCA": this.getVariMessage('WCA'),
            "WA":  this.getVariMessage('WA'),
            "WFL": this.getVariMessage('WFL'),
            "WCL": this.getVariMessage('WCL'),
            "CLS": this.getVariMessage('CLS')
        };
    }

    initAttachmentBars(): void {
        this.commentAttachSettings = {
            "isViewOnly":          this.domain.isSrSetupReadOnly,
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    true,
            "canShowProprietary":  true,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.historyAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SR",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.historyAttachSettings);
        this.setupAttachBars(this.commentAttachSettings);
    }

    setCommentsEditorConfig(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e: EventInfo<dxHtmlEditor>) => {
            let instance: dxHtmlEditor = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.isCommentsUpdating = true;
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsEditor, editorConfig);
    }

    isGridEditable(): boolean {
        return !this.domain.isSrSetupReadOnly;
    }

    updateGridRow(): void {
        let dataGrid: dxDataGrid = this.categoryListGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedCategoryRecord], false).then(() => {
            GridHelper.scrollToSelectedListRowStandard(dataGrid);           
        });

    }

    listGetGridConfig(): TipGridConfig<SrCategoryDTO> {
        let gridConfig: TipGridConfig<SrCategoryDTO> = GridComponent.getGridDefaultConfig(this.categoryListGridContainer);  // Load default config from Grid Component
        gridConfig.columns = this.supplierCategoryService.getListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":'row',
        };
        gridConfig.scrolling = {
            "mode":            "standard",
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<SrCategoryDTO, SrCategoryDTO>) => {
            // TODO: Fix hlog usage - $log.info('list onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            this.categoryListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.categoryListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.categoryListGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };
        gridConfig.onRowClick = (e: RowClickEvent<SrCategoryDTO, SrCategoryDTO>) => {
            // TODO: Fix hlog usage - $log.info('list onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let dataGrid: dxDataGrid = this.historyGrid.getGridInstance();
                this.historyGridData = [];
                dataGrid.refresh();
                if (this.domain.categoryListGridData && e.data) {
                    this.domain.currentRecordIndex = this.domain.categoryListGridData.indexOf(e.data);
                    this.domain.currentSelectedCategoryRecord = e.data;
                    this.updateGridRow();
                    if (gridDoubleClick(e)) {
                        setTimeout(()=> {
                            $('#generalTab').trigger('click');
                        }, 300);
                    } else {
                        setTimeout(()=> {
                            this.getSrCategoryData(e.data);
                        }, 300);
                    }
                }
            }
        };
        gridConfig.stateStoring = this.categoryListGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.categoryListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getReceivingScaleFactorsGridConfig(): TipGridConfig<SrDelScale> {
        let receivingGridConfig: TipGridConfig<SrDelScale> = GridComponent.getGridDefaultConfig(this.recDeliveryGridContainer);
        receivingGridConfig.columns = this.supplierCategoryService.getReceivingScaleFactorsGridColumns(this.vari[0], this.checkForDupInRecScale);
        receivingGridConfig.editing = {
            "mode":          'row',
            "allowUpdating": this.isGridEditable.bind(this),
            'allowDeleting': this.isGridEditable.bind(this),
            'allowAdding':   this.isGridEditable.bind(this),
        };
        receivingGridConfig.onEditingStart = (e: EditingStartEvent<SrDelScale, SrDelScale>) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", false);
            this.insertingNewRow = false;
        };
        receivingGridConfig.onRowUpdated = (e: RowUpdatedEvent<SrDelScale, SrDelScale>) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
            this.isRecScaleUpdating = true;
            this.updateField();
        };
        receivingGridConfig.onInitNewRow = (e: InitNewRowEvent<SrDelScale, SrDelScale>) => {
            // TODO: Fix hlog usage - $log.info('onInitNewRow', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory = this.srCategory?.toUpperCase();
            this.insertingNewRow = true;
        };
        receivingGridConfig.onRowInserted = (e: RowInsertedEvent<SrDelScale, SrDelScale>) => {
            // TODO: Fix hlog usage - $log.info('onRowInserted', e);
            this.isRecScaleUpdating = true;
            this.updateField();
            this.recDeliveryScaleData.length == 0 ? this.recDeliveryScaleData.push(e.data) : this.recDeliveryScaleData;
        };
        receivingGridConfig.onRowRemoved = (e: RowRemovedEvent<SrDelScale, SrDelScale>) => {
            // TODO: Fix hlog usage - $log.info('onRowRemoved', e);
            this.isRecScaleUpdating = true;
            this.updateField();
        };
        return receivingGridConfig;
    }

    ncGetGridConfig(): TipGridConfig<SrNcScale> {
        let gridConfig: TipGridConfig<SrNcScale> = GridComponent.getGridDefaultConfig(this.ncScaleGridContainer);
        gridConfig.columns = this.supplierCategoryService.getDispositionScaleFactorsGridColumns(this.vari[0], this.checkForDupInNcScale);
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": this.isGridEditable.bind(this),
            'allowDeleting': this.isGridEditable.bind(this),
            'allowAdding':   this.isGridEditable.bind(this),
        };
        gridConfig.customizeColumns = (columns) => {
            $.each(columns, (index, col) => {
                if (col.dataField === 'ncDisposition') {
                    col.lookup = {
                        "dataSource": (options) => {
                            let dataSourceConfiguration = {
                                "store": this.ncDispositionCodes
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'disCode',
                        "displayExpr": 'disCode'
                    };
                }
            });
        };
        gridConfig.onEditingStart = (e: EditingStartEvent<SrNcScale, SrNcScale>) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            e.component.columnOption("ncDisposition", "allowEditing", false);
            this.insertingNewRow = false;
        };
        gridConfig.onRowUpdated= (e: RowUpdatedEvent<SrNcScale, SrNcScale>) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
            this.isNcScaleUpdating = true;
            this.updateField();
        };
        gridConfig.onInitNewRow = (e: InitNewRowEvent<SrNcScale, SrNcScale>) => {
            // TODO: Fix hlog usage - $log.info('onInitNewRow', e);
            e.component.columnOption("ncDisposition", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory = this.srCategory;
            this.insertingNewRow = true;
        };
        gridConfig.onRowInserted= (e: RowInsertedEvent<SrNcScale, SrNcScale>) => {
            // TODO: Fix hlog usage - $log.info('onRowInserted', e);
            this.isNcScaleUpdating = true;
            this.updateField();
            this.ncScaleData.length == 0 ? this.ncScaleData.push(e.data) : this.ncScaleData;
        };
        gridConfig.onRowRemoved = (e: RowRemovedEvent<SrNcScale, SrNcScale>) => {
            // TODO: Fix hlog usage - $log.info('onRowRemoved', e);
            this.isNcScaleUpdating = true;
            this.updateField();
        };
        gridConfig.stateStoring = this.ncScaleGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ncScaleGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getPoScaleFactorsGridConfig(): TipGridConfig<SrPoScale> {
        let poGridConfig: TipGridConfig<SrPoScale> = GridComponent.getGridDefaultConfig(this.poDeliveryGridContainer);
        poGridConfig.columns = this.supplierCategoryService.getPOScaleFactorsGridColumns(this.vari[0], this.checkForDupInPoScale);
        poGridConfig.editing = {
            "mode":          'row',
            "allowUpdating": this.isGridEditable.bind(this),
            'allowDeleting': this.isGridEditable.bind(this),
            'allowAdding':   this.isGridEditable.bind(this),
        };
        poGridConfig.onEditingStart = (e: EditingStartEvent<SrPoScale, SrPoScale>) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", false);
            this.insertingNewRow = false;
        };
        poGridConfig.onRowUpdated= (e: RowUpdatedEvent<SrPoScale, SrPoScale>) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
            this.isPoScaleUpdating = true;
            this.updateField();
        };
        poGridConfig.onInitNewRow = (e: InitNewRowEvent<SrPoScale, SrPoScale>) => {
            // TODO: Fix hlog usage - $log.info('onInitNewRow', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory = this.srCategory.toUpperCase();
            this.insertingNewRow = true;
        };
        poGridConfig.onRowInserted = (e: RowInsertedEvent<SrPoScale, SrPoScale>) => {
            // TODO: Fix hlog usage - $log.info('onRowInserted', e);
            this.isPoScaleUpdating = true;
            this.updateField();
        };
        poGridConfig.onRowRemoved = (e: RowRemovedEvent<SrPoScale, SrPoScale>) => {
            // TODO: Fix hlog usage - $log.info('onRowRemoved', e);
            this.isPoScaleUpdating = true;
            this.updateField();
        };
        poGridConfig.stateStoring = this.poDeliveryGridHelper.initGridStateStoring();
        poGridConfig.toolbar = this.poDeliveryGridHelper.getToolBarConfig(poGridConfig.columns);
        return poGridConfig;
    }

    getQualitativeScaleFactorsGridConfig(): TipGridConfig<SrQicWeights> {
        let qualitativeGridConfig: TipGridConfig<SrQicWeights> = GridComponent.getGridDefaultConfig(this.qicWeightsGridContainer);
        qualitativeGridConfig.columns = this.supplierCategoryService.getQualitativeScaleFactorsGridColumns(this.vari[0], this.checkForDupInQicWeights);
        qualitativeGridConfig.editing = {
            "mode":          'row',
            "allowUpdating": this.isGridEditable.bind(this),
            'allowDeleting': this.isGridEditable.bind(this),
            'allowAdding':   this.isGridEditable.bind(this),
            'texts': {}
        };
        qualitativeGridConfig.customizeColumns = (columns) => {
            $.each(columns, (index, col) => {
                if (col.dataField === 'qicCode') {
                    col.lookup = {
                        "dataSource": (options) => {
                            let dataSourceConfiguration = {
                                "store": this.qualitativeQicCode
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'qicCode',
                        "displayExpr": 'qicCode'
                    };
                }
            });
        };
        qualitativeGridConfig.onEditingStart = (e: EditingStartEvent<SrQicWeights, SrQicWeights>) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            e.component.columnOption("qicCode", "allowEditing", false);
            this.updateQualitativeGridEditFlags();
            this.insertingNewRow = false;
        };
        qualitativeGridConfig.onRowUpdated= (e: RowUpdatedEvent<SrQicWeights, SrQicWeights>) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
            this.qualitativeTotal(this.qicWeightsData);
            this.updateQualitativeGridEditFlags();
        };
        qualitativeGridConfig.onRowRemoving = (e: RowRemovingEvent<SrQicWeights, SrQicWeights>) => {
            // using direct calculation on removing instead of qualitativeTotal
            // reason explained in comment block for "onRowInserting" AEF 3/14/2018
            // TODO: Fix hlog usage - $log.info('onRowRemoving', e);
            this.qiTotal = this.parseInt(this.qiTotal) - this.parseInt(e.data.qicWeight);
            this.updateQualitativeGridEditFlags();
        };
        qualitativeGridConfig.onRowRemoved = (e: RowRemovedEvent<SrQicWeights, SrQicWeights>) => {
            // TODO: Fix hlog usage - $log.info('onRowRemoved', e);
            e.component.refresh();
        };
        qualitativeGridConfig.onInitNewRow = (e: InitNewRowEvent<SrQicWeights, SrQicWeights>) => {
            // TODO: Fix hlog usage - $log.info('onInitNewRow', e);
            e.component.columnOption("qicCode", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory =  lodash.toUpper(this.srCategory);
            this.updateQualitativeGridEditFlags();
            this.insertingNewRow = true;
        };
        qualitativeGridConfig.onRowInserting = (e: RowInsertingEvent<SrQicWeights, SrQicWeights>) => {
            // TODO: Fix hlog usage - $log.info('onRowInserting', e);
            // there was a bug as follows: onRowInserted and onRowRemoved handler events were firing at awkward times
            // instead of ALL the time.
            // this code allows the total to be calculated properly regardless, since inserting and removing always fired.
            // the actual "rowInserted" method which is part of the grid will always "push" the data into qicWeightsData.
            // for RowRemoving. the item is not actually removed yet, so the total needs to be updated from there as well.
            // AEF 3/14/2018
            if (this.qiTotal == null) {
                this.qiTotal = 0;
            }
            this.qiTotal = this.parseInt(this.qiTotal) + this.parseInt(e.data.qicWeight);
            this.updateQualitativeGridEditFlags();
        };
        qualitativeGridConfig.onRowInserted = (e: RowInsertedEvent<SrQicWeights, SrQicWeights>) => {
            // TODO: Fix hlog usage - $log.info('onRowInserted', e);
            this.qicWeightsData.length == 0 ? this.qicWeightsData.push(e.data) : this.qicWeightsData;
            this.updateQualitativeGridEditFlags();
        };
        qualitativeGridConfig.stateStoring = this.qicWeightsGridHelper.initGridStateStoring();
        qualitativeGridConfig.toolbar = this.qicWeightsGridHelper.getToolBarConfig(qualitativeGridConfig.columns);
        return qualitativeGridConfig;
    }

    updateQualitativeGridEditFlags(): void {
        this.isQicWeightsUpdating = true;
        this.domain.dataModified();
    }

    // this method is use for making total of Qualitative Grid data.
    qualitativeTotal(data: SrQicWeights[]): void {
        let total: number = 0;
        if (data.length > 0) {
            for (let item of data) {
                total += item.qicWeight;
                this.qiTotal = total;
            }
        } else {
            this.qiTotal = 0;
        }
    }

    getHistoryGridConfig(): TipGridConfig<SrSetupHist> {
        let historyGridConfig: TipGridConfig<SrSetupHist> = GridComponent.getGridDefaultConfig(this.historyGridContainer);
        historyGridConfig.columns = this.supplierCategoryService.getHistoryGridColumns(this.vari[0]);
        historyGridConfig.editing = {
            "mode": 'row',
        };
        let superOnContentReady = historyGridConfig.onContentReady;
        historyGridConfig.onContentReady = (e: ContentReadyEvent<SrSetupHist, SrSetupHist>) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid: dxDataGrid = this.historyGrid.getGridInstance();
            if (dataGrid) {
                let keys: SrSetupHist[] = dataGrid.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                    let rowData: SrSetupHist = e.component.getSelectedRowsData()[0];
                    if (rowData) {
                        this.historyAttachSettings.attachmentGrp = rowData.attachmentGrp;
                        this.getHistoryComments(rowData);
                    }
                }
            }
        };
        historyGridConfig.onSelectionChanged = (e: SelectionChangedEvent<SrSetupHist, SrSetupHist>) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        historyGridConfig.onRowClick = (e: RowClickEvent<SrSetupHist, SrSetupHist>) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.historyAttachSettings.attachmentGrp = e.data.attachmentGrp;
                this.getHistoryComments(e.data);
            }
        };

        historyGridConfig.stateStoring = this.historyGridHelper.initGridStateStoring();
        historyGridConfig.toolbar = this.historyGridHelper.getToolBarConfig(historyGridConfig.columns);
        return historyGridConfig;
    }

    commentAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.commentAttachSettings.attachmentGrp = attachmentGrp;
        this.isAttachmentUpdating = true;
        this.domain.dataModified();
    }

    getHistoryComments(histInfo: SrSetupHist): void {
        let params: MemoRequestDTO = {
            "moduleType":   "SR",
            "mtsn":         histInfo.commentsMtsn,
            "businessUnit": histInfo.businessUnit
        };
        if (histInfo.commentsMtsn != 0) {
            this.supplierCategoryService.getSupplierHistoryCommentsData(params).subscribe(data => {
                if (data.message) {
                    this.router.navigate(['error'], { queryParams: { "data": data.message } });
                }
                this.historyCommentsData = data.text;
                // TODO: Fix hlog usage - $log.info('historyCommentsDataResult: ', this.historyCommentsData);
            });
        } else {
            this.historyCommentsData = "";
        }
    }

    updateCategoryListGridDataSource(): void {
        this.categoryListGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
    }

    loadListGrid(): void {
        let params: SrCategoryListRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.supplierCategoryService.getSupplierCategoryListData(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            if (data.message) {
                this.router.navigate(['error'], { queryParams: { "data": data.message } });
            }
            this.domain.originalCategoryListGridData = data.srCategoryList ?? [];
            this.domain.currentRecordIndex = -1;
            this.domain.currentSelectedCategoryRecord = {};
            this.domain.gridSettings = {};
            // TODO: Fix hlog usage - $log.info('RESULTS: ', this.domain.originalCategoryListGridData);
            if (this.domain.originalCategoryListGridData) {
                this.getSrCategoryData(this.domain.originalCategoryListGridData[0]);
            }
            this.updateCategoryListGridDataSource();
        });
    }

    getSrCategoryData(categoryInfo: SrCategoryDTO): Promise<void> {
        this.domain.isCategoryCreating = false;
        this.isCategoryUpdating = false;
        let params: SrCategoryRequestDTO = {
            "loginId":          this.userData.loginId,
            "businessUnit":     categoryInfo.businessUnit,
            "supplierCategory": categoryInfo.srCategory
        };

        return firstValueFrom(this.supplierCategoryService.getSrCategoryData(params)).then(data => {
            // TODO: Fix hlog usage - $log.info('getSrCategoryData: ', data);
            if (data.message) {
                this.router.navigate(['error'], { queryParams: { "data": data.message } });
            } else {
                this.srCategorySpecificData = data;
                // TODO: Fix hlog usage - $log.info('SrCategory Specific Data : ', this.srCategorySpecificData);
                this.domain.srCategorySpecificData = this.srCategorySpecificData;
                this.domain.setOriginalSrCategorySpecificData(this.domain.srCategorySpecificData);
                this.updateCategoryInfo();
                if (this.domain.shouldUpdateCategoryList) {
                    this.updateCategoryList();
                    this.domain.shouldUpdateCategoryList = false;
                }
            }
        });
    }

    updateCategoryInfo(): void {
        // generalTab
        this.srCategory = this.srCategorySpecificData?.supplierCategory?.srCategory;
        this.srCategoryDesc = this.srCategorySpecificData?.supplierCategory?.srCategoryDesc;
        this.calcActiveOrCal = this.srCategorySpecificData?.supplierCategory?.calcActiveOrCal;
        this.dormantInactiveMonths = this.srCategorySpecificData?.supplierCategory?.dormantInactiveMonths;
        this.srCertFromSmPn = this.srCategorySpecificData?.supplierCategory?.srCertFromSmPn;
        this.srCategoryRevision = this.srCategorySpecificData?.supplierCategory?.srCategoryRev;
        this.srCategoryRevisionBy = this.srCategorySpecificData?.supplierCategory?.revisedBy;
        this.srCategoryDateRevised = this.srCategorySpecificData?.supplierCategory?.revisionDate;
        this.defaultInternalContact1 = this.srCategorySpecificData?.supplierCategory?.defaultInternalContact1;
        this.defaultInternalContact2 = this.srCategorySpecificData?.supplierCategory?.defaultInternalContact2;
        this.certCreditAmount = this.srCategorySpecificData?.supplierCategory?.certCreditAmount;
        this.certCreditPercnt = this.srCategorySpecificData?.supplierCategory?.certCreditPercnt;
        this.bidcalcUseRate = this.srCategorySpecificData?.supplierCategory?.bidcalcUseRate;
        this.useInSkipLot = this.srCategorySpecificData?.supplierCategory?.useInSkipLot;
        this.useInSkipLotOriginal = this.srCategorySpecificData?.supplierCategory?.useInSkipLot;
        this.skipLotRequiredRating = this.srCategorySpecificData?.supplierCategory?.skipLotRequiredRating;
        this.skipLotUseRating = this.srCategorySpecificData?.supplierCategory?.skipLotUseRating;
        this.skipFrequency = this.srCategorySpecificData?.supplierCategory?.skipFrequency;
        this.qualLotsReq = this.srCategorySpecificData?.supplierCategory?.qualLotsReq;
        this.overrideDays = this.srCategorySpecificData?.supplierCategory?.overrideDays;
        this.lowRatingDisableSkipLot = this.srCategorySpecificData?.supplierCategory?.lowRatingDisableSkipLot;
        this.lowRatingResetQualLots = this.srCategorySpecificData?.supplierCategory?.lowRatingResetQualLots;
        this.carryoverForNoActiv = this.srCategorySpecificData?.supplierCategory?.carryoverForNoActiv;
        this.valueForNoActiv = this.srCategorySpecificData?.supplierCategory?.valueForNoActiv;
        this.carryoverForNoRecpt = this.srCategorySpecificData?.supplierCategory?.carryoverForNoRecpt;
        this.valueForNoRecpt = this.srCategorySpecificData?.supplierCategory?.valueForNoRecpt;
        this.caStatusRate = this.srCategorySpecificData?.supplierCategory?.caStatusRate;
        this.useCaCcaCode = this.srCategorySpecificData?.supplierCategory?.useCaCcaCode;
        this.ncAllowNegative = this.srCategorySpecificData?.supplierCategory?.ncAllowNegative;
        this.integrateSmPartStatusDm = this.srCategorySpecificData?.supplierCategory?.integrateSmPartStatusDm ;

        // History
        this.historyGridData = this.srCategorySpecificData?.supplierCategoryHist;

        // caTab
        this.caPoints = this.srCategorySpecificData?.supplierCategory?.caPoints;
        this.caLatePoints = this.srCategorySpecificData?.supplierCategory?.caLatePoints;
        this.caLateFlwPnts = this.srCategorySpecificData?.supplierCategory?.caLateFlwPnts;
        this.includeLateTasks = this.srCategorySpecificData?.supplierCategory?.includeLateTasks;

        // Receiving
        this.recDeliveryScaleData = this.srCategorySpecificData?.deliveryScale;
        this.winOrScaleDel = this.srCategorySpecificData?.supplierCategory?.winOrScaleDel;
        this.recPurchaseTypes = this.srCategorySpecificData?.supplierCategory?.recPurchaseTypes;
        this.riWeightPieces = this.srCategorySpecificData?.supplierCategory?.riWeightPieces;
        this.riWeightLots = this.srCategorySpecificData?.supplierCategory?.riWeightLots;
        this.riDelivPieces = this.srCategorySpecificData?.supplierCategory?.riDelivPieces;
        this.riDelivLots = this.srCategorySpecificData?.supplierCategory?.riDelivLots;
        this.earlyShipDays = this.srCategorySpecificData?.supplierCategory?.earlyShipDays;
        this.lateShipDays = this.srCategorySpecificData?.supplierCategory?.lateShipDays;
        this.useRecDateScheduled = this.srCategorySpecificData?.supplierCategory?.useRecDateScheduled;
        this.useRecDatePromised = this.srCategorySpecificData?.supplierCategory?.useRecDatePromised;
        this.useRecDateMRP = this.srCategorySpecificData?.supplierCategory?.useRecDateMRP;
        this.nullDateOntime = this.srCategorySpecificData?.supplierCategory?.nullDateOntime;
        this.qualUsesDateRec = this.srCategorySpecificData?.supplierCategory?.qualUsesDateRec;
        this.useWorkDays = this.srCategorySpecificData?.supplierCategory?.useWorkDays;

        // Nonconformance
        this.ncScaleData = this.srCategorySpecificData?.ncScale;
        this.ncWeightPieces = this.srCategorySpecificData?.supplierCategory?.ncWeightPieces;
        this.ncWeightLots = this.srCategorySpecificData?.supplierCategory?.ncWeightLots;
        this.useNcScales = this.srCategorySpecificData?.supplierCategory?.useNcScales;
        this.includeDpmoCalc = this.srCategorySpecificData?.supplierCategory?.includeDpmoCalc;
        this.ncDispositionCodes = this.srCategorySpecificData?.dispositionCodes;
        this.alwNcpcsGtNcqty = this.srCategorySpecificData?.supplierCategory?.alwNcpcsGtNcqty;

        // Comments
        this.comment = this.srCategorySpecificData?.srCategoryComment;
        this.commentOriginal = this.srCategorySpecificData?.srCategoryComment;
        this.commentAttachSettings.attachmentGrp = this.srCategorySpecificData?.supplierCategory?.attachmentGrp;
        this.commentsMtsn = this.srCategorySpecificData?.supplierCategory?.commentsMtsn;
        this.prevAttachmentGrp = this.srCategorySpecificData?.supplierCategory?.attachmentGrp;

        // blendedRating
        this.receivingDeliveryWeight = this.srCategorySpecificData?.supplierCategory?.receivingDeliveryWeight;
        this.poLineDeliveryWeight = this.srCategorySpecificData?.supplierCategory?.poLineDeliveryWeight;
        this.qualitativeAnalysisWeight = this.srCategorySpecificData?.supplierCategory?.qualitativeAnalysisWeight;
        this.qriQual = this.srCategorySpecificData?.supplierCategory?.qriQual;
        this.finalNcRatingWeight = this.srCategorySpecificData?.supplierCategory?.finalNcRatingWeight;
        this.qca = this.srCategorySpecificData?.supplierCategory?.qca;
        this.dpmoWeight = this.srCategorySpecificData?.supplierCategory?.dpmoWeight;
        this.rriDel = this.srCategorySpecificData?.supplierCategory?.rriDel;
        this.poLineDeliveryWeightOverall = this.srCategorySpecificData?.supplierCategory?.poLineDeliveryWeightOverall;
        this.qualitativeAnalysisWeightOverall = this.srCategorySpecificData?.supplierCategory?.qualitativeAnalysisWeightOverall;
        this.rriQual = this.srCategorySpecificData?.supplierCategory?.rriQual;
        this.finalNcRatingWeightOverall = this.srCategorySpecificData?.supplierCategory?.finalNcRatingWeightOverall;
        this.rca = this.srCategorySpecificData?.supplierCategory?.rca;
        this.dpmoWeightOverall = this.srCategorySpecificData?.supplierCategory?.dpmoWeightOverall;

        // validation
        this.pnValidate = this.srCategorySpecificData?.supplierCategory?.pnValidate;
        this.capabilityValidate = this.srCategorySpecificData?.supplierCategory?.capabilityValidate;
        this.vendorTypeValidate = this.srCategorySpecificData?.supplierCategory?.vendorTypeValidate;
        this.commodityValidate = this.srCategorySpecificData?.supplierCategory?.commodityValidate;
        this.partStatusEffectiveFrom = this.srCategorySpecificData?.supplierCategory?.partStatusEffectiveFrom;
        this.partStatusEffectiveTo = this.srCategorySpecificData?.supplierCategory?.partStatusEffectiveTo;
        this.parentVNumberValidate = this.srCategorySpecificData?.supplierCategory?.parentVNumberValidate;
        this.lockParentVNumberFld = this.srCategorySpecificData?.supplierCategory?.lockParentVNumberFld;
        this.surveyByValidate = this.srCategorySpecificData?.supplierCategory?.surveyByValidate;

        // reporting
        this.ratingAlertUser = this.srCategorySpecificData?.supplierCategory?.ratingAlertUser;
        this.alertRatingPercnt = this.srCategorySpecificData?.supplierCategory?.alertRatingPercnt;
        this.alertUseRate = this.srCategorySpecificData?.supplierCategory?.alertUseRate;
        this.gblDlvrPrfmTrgt = this.srCategorySpecificData?.supplierCategory?.gblDlvrPrfmTrgt;
        this.gblQltyPrfmTrgt = this.srCategorySpecificData?.supplierCategory?.gblQltyPrfmTrgt;

        // PO
        this.poDeliveryScaleData = this.srCategorySpecificData?.srPoScale;
        this.poRateMethod = this.srCategorySpecificData?.supplierCategory?.poRateMethod || "";
        this.poPurchaseTypes = this.srCategorySpecificData?.supplierCategory?.poPurchaseTypes;
        this.poEarlyShipDays = this.srCategorySpecificData?.supplierCategory?.poEarlyShipDays;
        this.poLateShipDays = this.srCategorySpecificData?.supplierCategory?.poLateShipDays;
        this.usePoDateScheduled = this.srCategorySpecificData?.supplierCategory?.usePoDateScheduled;
        this.usePoDatePromised = this.srCategorySpecificData?.supplierCategory?.usePoDatePromised;
        this.usePoDateMRP = this.srCategorySpecificData?.supplierCategory?.usePoDateMRP;
        this.poNullDateOntime = this.srCategorySpecificData?.supplierCategory?.poNullDateOntime;

        // Qualitative
        this.qualitativeQicCode = this.srCategorySpecificData?.srQicCodes;
        this.qualitativeQicCode.sort((a, b) => (a.qicCode > b.qicCode) ? 1 : -1);
        this.qicWeightsData = this.srCategorySpecificData?.srQicWeights;
        this.qualitativeTotal(this.qicWeightsData);

        this.setAccess();
    }

    updateCategoryList(): void {
        let supplierCategory: SrSetup = this.domain.srCategorySpecificData?.supplierCategory;
        let supplierCategoryInfo: SrCategoryDTO = {};
        supplierCategoryInfo.srSetupPk = supplierCategory.srSetupPk;
        supplierCategoryInfo.srCategory = supplierCategory.srCategory;
        supplierCategoryInfo.srCategoryDesc = supplierCategory.srCategoryDesc;
        supplierCategoryInfo.revisionDate = supplierCategory.revisionDate;
        supplierCategoryInfo.revisedBy = supplierCategory.revisedBy;
        supplierCategoryInfo.srCategoryRev = supplierCategory.srCategoryRev;
        supplierCategoryInfo.businessUnit = supplierCategory.businessUnit;

        this.domain.categoryListGridData[this.domain.currentRecordIndex] = supplierCategoryInfo;
        this.domain.currentSelectedCategoryRecord = this.domain.categoryListGridData[this.domain.currentRecordIndex];
        let index: number = this.domain.originalCategoryListGridData.findIndex(record => record.srCategory == supplierCategoryInfo.srCategory && record.businessUnit == supplierCategoryInfo.businessUnit);
        if (index != -1) {
            this.domain.originalCategoryListGridData.splice(index, 1, supplierCategoryInfo);
        }
        this.updateCategoryListGridDataSource();
    }

    setDefaultValues(): void {
        // generalTab
        this.bidcalcUseRate = "O12";
        this.calcActiveOrCal = "C";
        this.carryoverForNoActiv = "T";
        this.carryoverForNoRecpt = "T";
        this.dormantInactiveMonths = 24;
        this.integrateSmPartStatusDm = "F";
        this.lowRatingDisableSkipLot = "F";
        this.lowRatingResetQualLots = "T";
        this.skipLotUseRating = "Q12";
        this.srCertFromSmPn = "B";
        this.useInSkipLot = "F";

        // caTab
        this.caPoints = 5;
        this.caStatusRate = "CLS";
        this.includeLateTasks = "F";
        this.ncAllowNegative = "T";
        this.useCaCcaCode = "T";

        // Receiving
        this.earlyShipDays = 999;
        this.lateShipDays = 3;
        this.nullDateOntime = "F";
        this.qualUsesDateRec = "F";
        this.riDelivLots = 0;
        this.riDelivPieces = 100;
        this.riWeightLots = 0;
        this.riWeightPieces = 100;
        this.useRecDateMRP = "F";
        this.useRecDatePromised = "T";
        this.useRecDateScheduled = "F";
        this.useWorkDays = "T";
        this.winOrScaleDel = "Window";

        // Nonconformance
        this.alwNcpcsGtNcqty = "F";
        this.includeDpmoCalc = "F";
        this.ncWeightPieces = 100;
        this.useNcScales = "F";

        // Blended Rating
        this.finalNcRatingWeight = 70;
        this.finalNcRatingWeightOverall = 45;
        this.poLineDeliveryWeight = 30;
        this.poLineDeliveryWeightOverall = 10;
        this.qca = 20;
        this.qualitativeAnalysisWeight = 10;
        this.qualitativeAnalysisWeightOverall = 5;
        this.rca = 10;
        this.receivingDeliveryWeight = 70;
        this.rriDel = 30;

        // validation
        this.capabilityValidate = "O";
        this.commodityValidate = "O";
        this.partStatusEffectiveFrom = "T";
        this.partStatusEffectiveTo = "T";
        this.pnValidate = "L";
        this.domain.srCategorySpecificData.supplierCategory.vendorTypeValidate = "O";
        this.vendorTypeValidate = "O";
        this.domain.srCategorySpecificData.supplierCategory.parentVNumberValidate = "O";
        this.parentVNumberValidate = "O";
        this.domain.srCategorySpecificData.supplierCategory.lockParentVNumberFld = "F";
        this.lockParentVNumberFld = "F";
        this.domain.srCategorySpecificData.supplierCategory.surveyByValidate = "O";
        this.surveyByValidate = "O";

        // Reporting
        this.alertUseRate = "Q01";
        this.gblDlvrPrfmTrgt = 95;
        this.gblQltyPrfmTrgt = 98;

        // PO
        this.poEarlyShipDays = 999;
        this.poLateShipDays = 3;
        this.poNullDateOntime = "F";
        this.poRateMethod = "Window";
        this.usePoDateMRP = "F";
        this.usePoDatePromised = "F";
        this.usePoDateScheduled = "F";

        this.qualitativeTotal(this.qicWeightsData);
    }

    emptyCategoryInfo(): void {
        // grids
        this.historyGridData = [];
        this.qicWeightsData = [];
        this.poDeliveryScaleData = [];
        this.ncScaleData = [];
        this.recDeliveryScaleData = [];

        // generalTab
        this.srCategory = "";
        this.srCategoryDesc = "";
        this.srCategoryRevision = null;
        this.srCategoryRevisionBy = "";
        this.srCategoryDateRevised = "";
        this.certCreditAmount = null;
        this.certCreditPercnt = null;
        this.setResetCategoryForSkipLot = false;
        this.setOrResetFlag = "";
        this.skipFrequency = null;
        this.qualLotsReq = null;
        this.overrideDays = null;
        this.defaultInternalContact1 = "";
        this.defaultInternalContact2 = "";
        this.valueForNoActiv = null;
        this.valueForNoRecpt = null;
        
        // caTab
        this.caLatePoints = null;
        this.caLateFlwPnts = null;

        // Receiving
        this.recPurchaseTypes = "";

        // Nonconformance
        this.ncWeightLots = null;

        // Comments
        this.comment = "";
        this.commentAttachSettings.attachmentGrp = 0;
        this.commentsMtsn = 0;
        this.prevAttachmentGrp = 0;

        // blendedRating
        this.qriQual = null;
        this.dpmoWeight = null;
        this.rriQual = null;
        this.dpmoWeightOverall = null;

        // reporting
        this.ratingAlertUser = "";
        this.alertRatingPercnt = null;

        // PO
        this.poPurchaseTypes = "";

        this.setDefaultValues();
    }

    addNewSrCategory(): void {
        this.domain.isSrSetupReadOnly = false;
        this.domain.isCategoryCreating = true;
        this.domain.dataModified();
        this.domain.setOriginalSrCategorySpecificData(this.domain.srCategorySpecificData);
        this.emptyCategoryInfo();
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('suppliercategoryuiconfig')) {
            this.router.navigate([this.navigationService.getRouteForState('app.suppliercategory')]));
        }
        setTimeout(()=> {
            $('#generalTab').trigger('click');
        });
    }

    deleteRecord(): void {
        if (this.domain.currentSelectedCategoryRecord && this.domain.currentSelectedCategoryRecord.srSetupPk > 0) {
            this.showMessageBox('DELETE_RECORD_CONFIRM', MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSrCategory(this.domain.currentSelectedCategoryRecord);
                }
            });
        }
    }

    deleteSrCategory(row: SrCategoryDTO): void {
        let params: SrCategoryUpdateRequestDTO = {
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "srCategory":         row.srCategory,
            "isCategoryDeleting": true
        };
        this.supplierCategoryService.deleteSrCategory(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid(row);
            }
        });
    }

    removeFromGrid(row: SrCategoryDTO): void {
        let index: number = this.domain.originalCategoryListGridData.indexOf(row);
        if (index != -1) {
            this.domain.originalCategoryListGridData.splice(index, 1);
        }
        if (this.domain.categoryListGridData.length > 0) {
            this.domain.categoryListGridData.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedCategoryRecord = this.domain.categoryListGridData[this.domain.currentRecordIndex];
            this.updateGridRow();
            this.getSrCategoryData(this.domain.currentSelectedCategoryRecord);
        }
        if (this.domain.originalCategoryListGridData.length == 0) {
            this.domain.currentSelectedCategoryRecord = {};
            this.domain.currentRecordIndex = -1;
        }
        this.updateCategoryListGridDataSource();
    }

    getAllAttachmentBars(): TipAttachmentBarComponent[] {
        return [ this.commentAttachment ];
    }

    cancelData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.getAllAttachmentBars()).then(() => {
            this.srCategorySpecificData = lodash.cloneDeep(this.domain.originalSrCategorySpecificData);
            this.domain.srCategorySpecificData = lodash.cloneDeep(this.domain.originalSrCategorySpecificData);
            this.updateCategoryInfo();
            this.refreshUpdatedGrids();
            this.setUpdatingFlagsToFalse();
            this.domain.resetDataModifiedFlags();
            this.domain.isCategoryCreating = false;
            this.domain.localizationService?.cancelChanges();
            setTimeout(()=>{
                this.domain.dispatchEvent('CANCEL_SR_CATEGORY_UI_CONFIG_CHANGES');
            }, 100);
        });
    }

    refreshUpdatedGrids(): void {
        if (this.isQicWeightsUpdating) {
            let dataGrid: dxDataGrid = this.qicWeightsGrid.getGridInstance();
            dataGrid.refresh();
        }
    }

    validateAndSaveSrCategory(): void {
        if (this.useInSkipLot == "T" && (this.useInSkipLotOriginal == "F" || !this.useInSkipLotOriginal)) {
            this.updatePnCert = true;
            this.showMessageBox('CONFIRM_SKIPLOT_PROCESSING', MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                if(response == MESSAGE_DIALOG_BOX.YES) {
                    this.saveSrCategory();
                } else {
                    this.donotUpdatePnCert();
                }
            });
        } else {
            this.saveSrCategory();
        }
    }

    donotUpdatePnCert(): void {
        this.updatePnCert = false;
        this.saveSrCategory();
    }

    saveAllChanges(): void {
        let languageUpdatePromise: Promise<boolean> = Promise.resolve(!this.domain.saveDataDisable);
        if (this.isLanguageEdited()) {
            languageUpdatePromise = this.domain.localizationService.saveChanges();
        }
        if (!this.domain.saveDataDisable) {
            languageUpdatePromise.then(moveForward => moveForward && this.saveSrCategory());
        }
    }

    saveSrCategory(): void {
        this.isCategoryUpdating = (this.isRecScaleUpdating || this.isNcScaleUpdating || this.isPoScaleUpdating || this.isQicWeightsUpdating
            || this.isSrCategroyUpdated  || this.commentOriginal != this.comment ? true : false || this.isAttachmentUpdating
            || (this.domain.dataEdited && !this.domain.isCategoryCreating));
        this.isCategoryUpdating = this.domain.isCategoryCreating ? false : this.isCategoryUpdating;
        this.setValuesFromDomain();
        this.setSrCategoryInQicWeight();

        let params: SrCategoryUpdateRequestDTO = {
            "businessUnit":                     this.userData.businessUnit,
            "loginId":                          this.userData.loginId,
            "srCategoryRev":                    this.srCategoryRevision,
            "isCategoryCreating":               this.domain.isCategoryCreating,
            "isCategoryUpdating":               this.isCategoryUpdating,
            "isCategoryDeleting":               this.isCategoryDeleting,
            "isRecScaleUpdating":               this.isRecScaleUpdating,
            "isNcScaleUpdating":                this.isNcScaleUpdating,
            "isPoScaleUpdating":                this.isPoScaleUpdating,
            "isQicWeightsUpdating":             this.isQicWeightsUpdating,
            "isCommentsUpdating":               this.commentOriginal != this.comment ? true : false,
            "srCategory":                       this.srCategory.toUpperCase(),
            "srCategoryDesc":                   this.srCategoryDesc,
            "calcActiveOrCal":                  this.calcActiveOrCal,
            "dormantInactiveMonths":            this.dormantInactiveMonths,
            "srCertFromSmPn":                   this.srCertFromSmPn,
            "certCreditAmount":                 this.certCreditAmount,
            "certCreditPercnt":                 this.certCreditPercnt,
            "bidcalcUseRate":                   this.bidcalcUseRate,
            "useInSkipLot":                     this.useInSkipLot,
            "updatePnCert":                     this.updatePnCert,
            "setResetCategoryForSkipLot":       this.setResetCategoryForSkipLot,
            "setOrResetFlag":                   this.setOrResetFlag,
            "skipLotRequiredRating":            this.skipLotRequiredRating,
            "skipLotUseRating":                 this.skipLotUseRating,
            "skipFrequency":                    this.skipFrequency,
            "qualLotsReq":                      this.qualLotsReq,
            "overrideDays":                     this.overrideDays,
            "lowRatingDisableSkipLot":          this.lowRatingDisableSkipLot,
            "lowRatingResetQualLots":           this.lowRatingResetQualLots,
            "caPoints":                         this.caPoints,
            "caStatusRate":                     this.caStatusRate,
            "caLatePoints":                     this.caLatePoints,
            "caLateFlwPnts":                    this.caLateFlwPnts,
            "includeLateTasks":                 this.includeLateTasks,
            "winOrScaleDel":                    this.winOrScaleDel,
            "recPurchaseTypes":                 this.recPurchaseTypes,
            "earlyShipDays":                    this.earlyShipDays,
            "lateShipDays":                     this.lateShipDays,
            "useRecDateScheduled":              this.useRecDateScheduled,
            "useRecDatePromised":               this.useRecDatePromised,
            "useRecDateMRP":                    this.useRecDateMRP,
            "nullDateOntime":                   this.nullDateOntime,
            "recDeliveryScale":                 this.recDeliveryScaleData,
            "poDelScale":                       this.poDeliveryScaleData,
            "qicWeights":                       this.qicWeightsData,
            "riWeightLots":                     this.riWeightLots,
            "riWeightPieces":                   this.riWeightPieces,
            "riDelivPieces":                    this.riDelivPieces,
            "riDelivLots":                      this.riDelivLots,
            "ncScale":                          this.ncScaleData,
            "useNcScales":                      this.useNcScales,
            "includeDpmoCalc":                  this.includeDpmoCalc,
            "ncWeightPieces":                   this.ncWeightPieces,
            "ncWeightLots":                     this.ncWeightLots,
            "receivingDeliveryWeight":          this.receivingDeliveryWeight,
            "poLineDeliveryWeight":             this.poLineDeliveryWeight,
            "qualitativeAnalysisWeight":        this.qualitativeAnalysisWeight,
            "finalNcRatingWeight":              this.finalNcRatingWeight,
            "dpmoWeight":                       this.dpmoWeight,
            "poLineDeliveryWeightOverall":      this.poLineDeliveryWeightOverall,
            "qualitativeAnalysisWeightOverall": this.qualitativeAnalysisWeightOverall,
            "finalNcRatingWeightOverall":       this.finalNcRatingWeightOverall,
            "dpmoWeightOverall":                this.dpmoWeightOverall,
            "pnValidate":                       this.pnValidate,
            "capabilityValidate":               this.capabilityValidate,
            "vendorTypeValidate":               this.vendorTypeValidate,
            "commodityValidate":                this.commodityValidate,
            "partStatusEffectiveFrom":          this.partStatusEffectiveFrom,
            "partStatusEffectiveTo":            this.partStatusEffectiveTo,
            "ratingAlertUser":                  this.ratingAlertUser,
            "alertUseRate":                     this.alertUseRate,
            "alertRatingPercnt":                this.alertRatingPercnt,
            "gblDlvrPrfmTrgt":                  this.gblDlvrPrfmTrgt,
            "gblQltyPrfmTrgt":                  this.gblQltyPrfmTrgt,
            "poRateMethod":                     this.poRateMethod && this.poRateMethod != "" ? this.poRateMethod : null,
            "poPurchaseTypes":                  this.poPurchaseTypes,
            "poEarlyShipDays":                  this.poEarlyShipDays,
            "poLateShipDays":                   this.poLateShipDays,
            "usePoDateScheduled":               this.usePoDateScheduled,
            "usePoDatePromised":                this.usePoDatePromised,
            "usePoDateMRP":                     this.usePoDateMRP,
            "poNullDateOntime":                 this.poNullDateOntime,
            "commentsMtsn":                     this.commentsMtsn,
            "commentsText":                     this.comment,
            "attachmentGrp":                    this.commentAttachSettings.attachmentGrp,
            "rriDel":                           this.rriDel,
            "qca":                              this.qca,
            "qriQual":                          this.qriQual,
            "rca":                              this.rca,
            "rriQual":                          this.rriQual,
            "defaultInternalContact1":          this.defaultInternalContact1,
            "defaultInternalContact2":          this.defaultInternalContact2,
            "carryoverForNoActiv":              this.carryoverForNoActiv,
            "valueForNoActiv":                  this.valueForNoActiv,
            "carryoverForNoRecpt":              this.carryoverForNoRecpt,
            "valueForNoRecpt":                  this.valueForNoRecpt,
            "qualUsesDateRec":                  this.qualUsesDateRec,
            "useWorkDays":                      this.useWorkDays,
            "alwNcpcsGtNcqty":                  this.alwNcpcsGtNcqty,
            "ncAllowNegative":                  this.ncAllowNegative,
            "integrateSmPartStatusDm":          this.integrateSmPartStatusDm,
            "useCaCcaCode":                     this.useCaCcaCode,
            "parentVNumberValidate":            this.parentVNumberValidate,
            "lockParentVNumberFld":             this.lockParentVNumberFld,
            "surveyByValidate":                 this.surveyByValidate
        };

        let isValidSrCategory: boolean = this.validateSrcategorySetup();
        if (!isValidSrCategory) {
            // No need to reload tab when validation fails.
            this.shouldPreventProcessError = true;
            this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        } else {
            TipAttachmentBarComponent.saveAttachmentBars(this.getAllAttachmentBars()).then(() => {
                this.supplierCategoryService.saveSrCategory(params).subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('saveSrCategory: ', data);
                    if (data.message) {
                        if (data.messageType == "INFO") {
                            // Redirect to List screen and refresh the controller
                            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.router.navigate([this.navigationService.getRouteForState('app.suppliercategory')]), { queryParams: {}, { "reload": 'app.suppliercategory' } });
                            });
                        } else {
                            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.processError();
                            });
                        }
                    } else if (this.goingToState && !this.goingToSelfState()) { // to reload the list while saving from ui config state.
                        this.setUpdatingFlagsToFalse();
                        this.domain.isCategoryCreating = false;
                        this.domain.resetDataModifiedFlags();
                        this.router.navigate([this.navigationService.getRouteForState(this.goingToState)]);
                    } else {
                        this.updateDmWhereUsedList();
                        this.setUpdatingFlagsToFalse();
                        if (this.domain.isCategoryCreating) {
                            this.domain.categoryListGridData = this.domain.categoryListGridData ? this.domain.categoryListGridData : [];
                            let categoryObj: SrCategoryDTO = {
                                "srCategory":   this.srCategory.toUpperCase(),
                                "businessUnit": params.businessUnit
                            };
                            this.domain.categoryListGridData.push(categoryObj);
                            this.domain.originalCategoryListGridData.push(categoryObj);
                            this.domain.currentSelectedCategoryRecord = categoryObj;
                        }
                        this.domain.isCategoryCreating = false;
                        this.domain.resetDataModifiedFlags();
                        let categoryInfo: SrSetup = {};
                        categoryInfo.srCategory = params.srCategory;
                        categoryInfo.businessUnit = params.businessUnit;
                        this.domain.currentRecordIndex = this.domain.categoryListGridData.findIndex(r => r.srCategory == this.domain.currentSelectedCategoryRecord.srCategory && r.businessUnit == this.domain.currentSelectedCategoryRecord.businessUnit);
                        this.domain.currentSelectedCategoryRecord = this.domain.categoryListGridData[this.domain.currentRecordIndex];
                        this.domain.shouldUpdateCategoryList = true;
                        this.getSrCategoryData(this.domain.currentSelectedCategoryRecord);
                        this.domain.dispatchEvent('SR_CATEGORY_UI_CONFIG_LOADED', categoryInfo);
                    }
                });
            });
        }
    }

    setValuesFromDomain(): void {
        this.vendorTypeValidate = lodash.get(this.domain, 'srCategorySpecificData.supplierCategory.vendorTypeValidate');
        this.parentVNumberValidate = lodash.get(this.domain, 'srCategorySpecificData.supplierCategory.parentVNumberValidate');
        this.lockParentVNumberFld =  lodash.get(this.domain, 'srCategorySpecificData.supplierCategory.lockParentVNumberFld');
        this.surveyByValidate = lodash.get(this.domain, 'srCategorySpecificData.supplierCategory.surveyByValidate');
    }

    setSrCategoryInQicWeight(): void {
        if (this.isQicWeightsUpdating && this.qicWeightsData && this.qicWeightsData.length > 0) {
            this.qicWeightsData.forEach(item => {
                if (isNullOrEmptyString(item.srCategory)) {
                    item.srCategory = lodash.toUpper(this.srCategory);
                }
            });
        }
    }

    validateSrcategorySetup(): boolean {
        this.warningMessage = "";
        let riTotal = this.parseInt(this.riDelivPieces) + this.parseInt(this.riDelivLots);
        let riQualityTotal = this.parseInt(this.riWeightPieces) + this.parseInt(this.riWeightLots);
        let ncTotal = this.parseInt(this.ncWeightPieces) + this.parseInt(this.ncWeightLots);
        this.deliveryTotal = this.parseFloat(this.receivingDeliveryWeight) + this.parseFloat(this.poLineDeliveryWeight);
        this.qualityTotal = this.parseFloat(this.qualitativeAnalysisWeight) + this.parseFloat(this.qriQual) + this.parseFloat(this.finalNcRatingWeight) + this.parseFloat(this.qca) + this.parseFloat(this.dpmoWeight);
        this.overallTotal = this.parseFloat(this.rriDel) + this.parseFloat(this.poLineDeliveryWeightOverall) + this.parseFloat(this.qualitativeAnalysisWeightOverall) + this.parseFloat(this.rriQual) + this.parseFloat(this.finalNcRatingWeightOverall) + this.parseFloat(this.rca) + this.parseFloat(this.dpmoWeightOverall);
        if (this.srCategory == "") {
            this.warningMessage = this.getVariMessage('GENERAL_SR_CATEGORY_WARNING_MESSAGE');
        } else if (riTotal !== 100) {
            this.warningMessage = this.getVariMessage('RECEIVING_DELIVERY_WEIGHTS_WARNING_MESSAGE');
        } else if (riQualityTotal !== 100) {
            this.warningMessage = this.getVariMessage('RECEIVING_QUALITY_WEIGHTS_WARNING_MESSAGE');
        } else if (ncTotal !== 100) {
            this.warningMessage = this.getVariMessage('NONCONFORMANCE_WEIGHTS_WARNING_MESSAGE');
        } else if (this.deliveryTotal !== 100) {
            this.warningMessage = this.getVariMessage('BLENDING_RATING_DELIVERY_WARNING_MESSAGE');
        } else if (this.qualityTotal !== 100) {
            this.warningMessage = this.getVariMessage('BLENDING_RATING_QUALITY_WARNING_MESSAGE');
        } else if (this.overallTotal !== 100) {
            this.warningMessage = this.getVariMessage('BLENDING_RATING_OVERALL_WARNING_MESSAGE');
        } else if ((this.qicWeightsData != null && this.qicWeightsData.length > 0) && (this.qiTotal !== 100)) {
            this.warningMessage = this.getVariMessage('QUALITATIVE_WEIGHTS_WARNING_MESSAGE');
        }

        if (this.warningMessage == "") {
            return true;
        } else {
            this.errorWindowDirector = this.warningMessage;
            return false;
        }
    }

    parseInt(val: number | string): number {
        if (isNullOrUndefined(val)) {
            return 0;
        }
        let newValue: number = parseInt(val.toString());
        return isNaN(newValue) ? 0 : newValue;
    }

    parseFloat(val: number | string): number {
        if (isNullOrUndefined(val)) {
            return 0;
        }
        let newValue: number = parseFloat(val.toString());
        return isNaN(newValue) ? 0 : newValue;
    }

    goingToSelfState(): boolean {
        return this.goingToState.includes('app.suppliercategory');
    }

    checkSupplierCategoryName(): void {
        const category = this.srCategory.toUpperCase();
        if (this.domain.lastCheckedSupplierCategory != category) {
            this.domain.lastCheckedSupplierCategory = category;
            let params: SrCategoryRequestDTO = {
                "loginId":          this.userData.loginId,
                "businessUnit":     this.userData.businessUnit,
                "supplierCategory": category
            };
            this.supplierCategoryService.checkForDupplicateCategory(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info('checkForDupplicateCategory: ', data);
                this.dupplicateCategoryResponse = data;
                if (this.dupplicateCategoryResponse.isActiveCategoryExist) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.processError();
                    });
                    this.lastCheckedSupplierCategory = '';
                } else if (this.dupplicateCategoryResponse.isInActiveCategoryExist) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                        if(response == MESSAGE_DIALOG_BOX.YES) {
                            this.loadCategoryInfo();
                        }
                    });
                    this.srCategoryRevision = lodash.get(this, "dupplicateCategoryResponse.supplierCategory.srCategoryRev", null);
                } else {
                    this.srCategoryRevision = null;
                }
            });
        }
    }

    loadCategoryInfo(): void {
        this.srCategorySpecificData.supplierCategory = this.dupplicateCategoryResponse.supplierCategory as SrSetup;
        this.srCategorySpecificData.srCategoryComment = this.dupplicateCategoryResponse.srCategoryComment;
        this.srCategorySpecificData.deliveryScale = this.dupplicateCategoryResponse.deliveryScale;
        this.srCategorySpecificData.ncScale = this.dupplicateCategoryResponse.ncScale;
        this.srCategorySpecificData.srPoScale = this.dupplicateCategoryResponse.srPoScale;
        this.srCategorySpecificData.srQicWeights = this.dupplicateCategoryResponse.srQicWeights;
        this.srCategorySpecificData.dispositionCodes = this.dupplicateCategoryResponse.dispositionCodes;
        this.srCategorySpecificData.supplierCategoryHist = [];
        this.updateCategoryInfo();
    }

    processError(): void {
        if (this.shouldPreventProcessError) {
            this.shouldPreventProcessError = false;
            return;
        }
        switch (this.errorWindowDirector) {
            case this.getVariMessage('GENERAL_SET_RADIO_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#generalTab').trigger('click');
                break;
            case this.getVariMessage('GENERAL_RATING_REQUIRED_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#generalTab').trigger('click');
                break;
            case this.getVariMessage('GENERAL_SR_CATEGORY_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#generalTab').trigger('click');
                break;
            case this.getVariMessage('RECEIVING_DELIVERY_WEIGHTS_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#receivingTab').trigger('click');
                break;
            case this.getVariMessage('RECEIVING_QUALITY_WEIGHTS_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#receivingTab').trigger('click');
                break;
            case this.getVariMessage('NONCONFORMANCE_WEIGHTS_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#nonconformanceTab').trigger('click');
                break;
            case this.getVariMessage('BLENDING_RATING_DELIVERY_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#blendedRatingTab').trigger('click');
                break;
            case this.getVariMessage('BLENDING_RATING_QUALITY_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#blendedRatingTab').trigger('click');
                break;
            case this.getVariMessage('BLENDING_RATING_OVERALL_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#blendedRatingTab').trigger('click');
                break;
            case this.getVariMessage('PO_DELIVERY_WEIGHTS_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#poTab').trigger('click');
                break;
            case this.getVariMessage('QUALITATIVE_WEIGHTS_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#qualitativeTab').trigger('click');
                break;
        }
    }

    onDefaultContact1Blur(): void {
        this.validateInternalContact("defaultInternalContact1");
    }

    onDefaultContact2Blur(): void {
        this.validateInternalContact("defaultInternalContact2");
    }

    isSingleCase(value: string): string {
        if (value == value.toUpperCase()) {
            return null;
        } else if (value == value.toLowerCase()) {
            return null;
        } else {
            return this.getVariMessage('INVALID_MIXED');
        }
    }

    validateInternalContact(id: string): void {
        if (this[id]) {
            // Check for mixed case
            this.warningMessage = this.isSingleCase(this[id]);
            if (this.warningMessage) {
                this[id] = "";
                this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.processError();
                });
            } else {
                let params: NcBaseDTO = {
                    "loginId": this[id]
                };
                this.supplierCategoryService.validateAssignToData(params).subscribe(data =>{
                    // TODO: Fix hlog usage - $log.info('validateInternalContact', data);
                    if (data.message) {
                        this[id] = "";
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.processError();
                        });
                    }
                });
            }
        }
    }

    updateField(): void {
        this.isSrCategroyUpdated = true;
        this.domain.dataModified();
        this.domain.setOriginalSrCategorySpecificData(this.domain.srCategorySpecificData);
    }

    updateRecDate(id: string): void {
        switch (id) {
            case "dateScheduled":
                this.useRecDateScheduled = 'T';
                this.useRecDatePromised = 'F';
                this.useRecDateMRP = 'F';
                break;
            case "datePromised":
                this.useRecDateScheduled = 'F';
                this.useRecDatePromised = 'T';
                this.useRecDateMRP = 'F';
                break;
            case "dateMRP":
                this.useRecDateScheduled = 'F';
                this.useRecDatePromised = 'F';
                this.useRecDateMRP = 'T';
                break;
        }
        this.updateField();
    }

    updatePoDate(id: string): void {
        switch (id) {
            case "dateScheduled":
                this.usePoDatePromised = 'F';
                this.usePoDateMRP = 'F';
                break;
            case "datePromised":
                this.usePoDateScheduled = 'F';
                this.usePoDateMRP = 'F';
                break;
            case "dateMRP":
                this.usePoDateScheduled = 'F';
                this.usePoDatePromised = 'F';
                break;
        }
        this.updateField();
    }

    openClickedTab(event: Event, tabId: string): void {
        switch (tabId) {
            case 'list':
                this.openListTab(event);
                break;
            case 'history':
                this.openHistoryTab(event);
                break;
            case 'uiConfig':
                if(this.domain.saveDataDisable) {
                    this.uiConfigTabActive = true;
                    $('#generalUiConfig').trigger('click');
                    this.router.navigate([this.navigationService.getRouteForState('app.suppliercategory.suppliercategoryuiconfig.general')]));
                    setTimeout(()=> {
                        this.openTab(event, tabId);
                    }, 300);
                } else {
                    this.showMessageBox('SAVE_DATA_WARNING', MESSAGE_DIALOG_BOX.OK);
                }
                break;
            default:
                if(!this.domain.generalUILayoutChanged) {
                    this.uiConfigTabActive = false;
                    setTimeout(()=> {
                        this.openTab(event, tabId);
                    }, 300);
                }
                this.router.navigate([this.navigationService.getRouteForState('app.suppliercategory')]));
                break;
        }
    }

    openListTab(event: Event): void {
        // TODO: Fix hlog usage - $log.info("openListTab event:", event);
        this.UpdateWarningMessage = "";
        this.isSrCategroyUpdated = (this.isRecScaleUpdating || this.isNcScaleUpdating || this.isPoScaleUpdating || this.isQicWeightsUpdating || this.isCommentsUpdating || this.isAttachmentUpdating) ? true : this.isSrCategroyUpdated;
        // TODO: Fix hlog usage - $log.info("isSrCategroyUpdated:", this.isSrCategroyUpdated);
        if (this.domain.isCategoryCreating || this.domain.dataEdited || this.isLanguageEdited()) {
            this.showMessageBox('SAVE_DATA_WARNING', MESSAGE_DIALOG_BOX.OK);
            if (event) {
                event.preventDefault();
            }
        } else if (this.isSrCategroyUpdated) {
            if (event) {
                event.preventDefault();
            }
            this.UpdateWarningMessage = this.getVariMessage('SUPPLIER_CATEGORY_MODIFIED_WARNING_MESSAGE');
            showModal('#SrCatUpdateWarningMess');
        } else {
            this.uiConfigTabActive = false;
            this.router.navigate([this.navigationService.getRouteForState('app.suppliercategory')]));
            setTimeout(()=> {
                this.openTab(event, 'list');
            }, 300);
        }
        this.updateCategoryListGridDataSource();
        this.updateGridRow();
        this.categoryListGrid.getGridInstance().refresh();
    }

    donotUpdateSrCat(event: Event): void {
        this.setUpdatingFlagsToFalse();
        if (this.goingToState) {
            hideModal('#SrCatUpdateWarningMess');
            this.router.navigate([this.navigationService.getRouteForState(this.goingToState)]);
        } else {
            this.srCategorySpecificData = this.domain.srCategorySpecificData;
            this.updateCategoryInfo();
            this.openTab(event, 'list');
            this.updateCategoryListGridDataSource();
            this.updateGridRow();
            this.categoryListGrid.getGridInstance().refresh();
        }
    }

    openHistoryTab(event: Event): void {
        if(!this.domain.generalUILayoutChanged) {
            this.uiConfigTabActive = false;
            let dataGrid: dxDataGrid = this.historyGrid.getGridInstance();
            setTimeout(()=> {
                dataGrid.refresh();
                this.openTab(event, 'history');
            }, 300);
        }
        this.router.navigate([this.navigationService.getRouteForState('app.suppliercategory')]));
    }

    openTab(event: Event, tabId: string): void {
        openTabFunction(event, tabId);
    }

    setUpdatingFlagsToFalse(): void {
        this.isSrCategroyUpdated = false;
        this.isRecScaleUpdating = false;
        this.isNcScaleUpdating = false;
        this.isPoScaleUpdating = false;
        this.isQicWeightsUpdating = false;
        this.isCommentsUpdating = false;
        this.isAttachmentUpdating = false;
    }

    drilldownHistoryRevisedBy(revisedBy: string): void {
        this.viewInfoDrilldown(revisedBy, this.getVariMessage('REVISED_BY'), INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownEmailRecipientLoginId(ratingAlertUser: string): void {
        this.viewInfoDrilldown(ratingAlertUser, this.getVariMessage('EMAIL_RECIPIENT_LOGINID'), INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownInternalContact1(defaultInternalContact1: string): void {
         this.viewInfoDrilldown(defaultInternalContact1, this.getVariMessage('INTERNAL_CONTACT'), INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownInternalContact2(defaultInternalContact2: string): void {
        this.viewInfoDrilldown(defaultInternalContact2, this.getVariMessage('INTERNAL_CONTACT2'), INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown(drilldownValue: string, caption: string, drilldownType: INFO_DRILLDOWN_TYPE): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(drilldownValue, caption, drilldownType);
        });
    }

    openLoginIdFindForm(findFromData: string): void {
        this.loginIdFindFromData = findFromData;
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData: LoginIdFindFormEvent): void {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this[this.loginIdFindFromData] = selectedRowsData[0].loginId;
            this.updateField();
        }
    }

    prevRecord(): void {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.categoryListGridData[this.domain.currentRecordIndex]);
    }

    nextRecord(): void {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.categoryListGridData[this.domain.currentRecordIndex]);
    }

    firstRecord(): void {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.categoryListGridData[this.domain.currentRecordIndex]);
    }

    lastRecord(): void {
        this.domain.currentRecordIndex = this.domain.categoryListGridData.length - 1;
        this.setRecord(this.domain.categoryListGridData[this.domain.currentRecordIndex]);
    }

    setRecord(record: SrCategoryDTO): void {
        this.domain.currentSelectedCategoryRecord = record;
        this.updateGridRow();
        this.getSrCategoryData(record).then(() => {
            this.domain.dispatchEvent('SR_CATEGORY_UI_CONFIG_LOADED');
        });
    }

    allowPrev(): boolean {
        return this.domain.categoryListGridData && this.domain.categoryListGridData.length > 1 && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 && !this.isLanguageEdited();
    }

    allowNext(): boolean {
        return this.domain.categoryListGridData && this.domain.saveDataDisable && !this.isLanguageEdited()
            && this.domain.currentRecordIndex < (this.domain.categoryListGridData.length - 1) && this.domain.categoryListGridData.length > 1;
    }

    showMessageBox(msg: string, decision: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                this.goingToState = transitionInfo.goingToState;
                if(!this.domain.saveDataDisable && (transitionInfo.leavingState.includes("app.suppliercategory.suppliercategoryuiconfig") || !transitionInfo.goingToState.includes("app.suppliercategory"))) {
                    if(transitionInfo.goingToState !== transitionInfo.leavingState) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK);
                    }
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('SR', businessUnit, selectedModuleType);
    }

    updateDmWhereUsedList(): void {
        this.commentAttachment.settings.prevAttachGrp = this.prevAttachmentGrp;
        this.commentAttachment.settings.attachmentGrp = this.commentAttachSettings.attachmentGrp;
        this.commentAttachment.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(this.srCategorySpecificData.supplierCategory.srCategory, null, null, "Supplier Category Comments", null);
        TipAttachmentBarComponent.updateDmWhereUsedList([this.commentAttachment]);
    }
}

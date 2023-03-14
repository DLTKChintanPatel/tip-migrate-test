'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SupplierCategoryService } from './supplierCategory.service';
import { SupplierCategoryDomain } from './supplierCategory.domain';
import { SupplierCategoryCommonController } from './supplierCategoryCommon.controller';
import { GridComponent, gridDoubleClick } from '../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../tipBasicComponents/grid/grid.types';
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from '../common/enums-angular';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { hideModal, showModal, showTab, unhideBackgroundTab } from 'src/sm_client/app/utils/htmlComponentUtils';
import dxHtmlEditor, { Properties } from 'devextreme/ui/html_editor';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GridHelper } from '../tipBasicComponents/grid/gridHelper.util';
import { LocalizationServiceType } from '../../common/localizationServiceAngular/localizationService.type';
import { LocalizationService } from '../../common/localizationServiceAngular/localizationService';
import { DuplicateSrCategoryResponseDTO } from '../../common/dataservice/dto/duplicateSrCategoryResponseDTO.model';
import { SrCategoryRequestDTO } from '../../common/dataservice/dto/srCategoryRequestDTO.model';
import { SrCategoryResponseDTO } from '../../common/dataservice/dto/srCategoryResponseDTO.model';
import { SrCategoryDTO } from '../../common/dataservice/dto/srCategoryDTO.model';
import { SrCategoryUpdateRequestDTO } from '../../common/dataservice/dto/srCategoryUpdateRequestDTO.model';
import { NcBaseDTO } from '../../common/dataservice/dto/ncBaseDTO.model';
import { SrCategoryListRequestDTO } from '../../common/dataservice/dto/srCategoryListRequestDTO.model';
import { isNullOrEmptyString } from '../../utils/objectUtils';
import dxDataGrid from 'devextreme/ui/data_grid';
import { GDispositionCodeResponseDTO } from '../../common/dataservice/dto/gDispositionCodeResponseDTO.model';
import { SrQICCodes } from '../../common/dataservice/domain/srQICCodes.model';
import { TipGridDataSource } from '../tipBasicComponents/grid/gridDataSource.util';
import { SrSetupHist } from '../../common/dataservice/domain/srSetupHist.model';
import { SrQicWeights } from '../../common/dataservice/domain/srQicWeights.model';
import { SrNcScale } from '../../common/dataservice/domain/srNcScale.model';
import { SrDelScale } from '../../common/dataservice/domain/srDelScale.model';
import { SrPoScale } from '../../common/dataservice/domain/srPoScale.model';
import { SrSetup } from '../../common/dataservice/domain/srSetup.model';
import { firstValueFrom } from '../../utils/observableUtils';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { CleanUpEvents, StateTransitionInfo } from '../baseComponent.controller';

@Component({
    selector: 'supplier-category',
    templateUrl: './supplierCategory.html'
})
export class SupplierCategoryComponent extends SupplierCategoryCommonController  implements OnInit, OnDestroy {
    recDeliveryGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    recDeliveryGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    recDeliveryScaleGridConfig: TipGridConfig<SrDelScale>;
    recDeliveryScaleData: SrDelScale[];
    recDeliveryGridHelper: GridHelper;
    ncScaleGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    ncScaleGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    ncScaleGridConfig: TipGridConfig<SrNcScale>;
    ncScaleData: SrNcScale[];
    ncScaleGridHelper: GridHelper;
    poDeliveryGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    poDeliveryGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    poDeliveryGridConfig: TipGridConfig<SrPoScale>;
    poDeliveryScaleData: SrPoScale[];
    poDeliveryGridHelper: GridHelper;
    qicWeightsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    qicWeightsGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    qicWeightsGridConfig: TipGridConfig<SrQicWeights>;
    qicWeightsData: SrQicWeights[];
    qicWeightsGridHelper: GridHelper;
    historyGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    historyGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    historyGridConfig: TipGridConfig<SrSetupHist>;
    historyGridData: SrSetupHist[];
    historyGridHelper: GridHelper;
    categoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    categoryListGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    categoryListGridConfig: TipGridConfig<SrCategoryDTO>;
    categoryListGridHelper: GridHelper;
    categoryListGridDataSource: TipGridDataSource<SrCategoryDTO>;
    commentAttachSettings: TipAttachmentSettings;
    historyAttachSettings: TipAttachmentSettings;
    comment: string;
    historyCommentsData: string;
    goingToState: string;
    uiConfigTabActive: boolean;
    gridCanEdit: boolean;
    recDeliveryGridCanEdit: boolean;
    poScaleGridCanEdit: boolean;
    historyGridCanEdit: boolean;
    categoryListgridCanEdit: boolean;
    qicWeightsGridCanEdit: boolean;
    ncScaleGridCanEdit: boolean;
    loginIdFindFromData: string;
    selectedTab: string;
    shouldPreventProcessError: boolean;
    errorWindowDirector: string;
    lastCheckedSupplierCategory: string;
    dupplicateCategotWarningMessage: string;
    srCategorySpecificData: SrCategoryResponseDTO;
    dupplicateCategoryResponse: DuplicateSrCategoryResponseDTO;
    ncDispositionCodes: GDispositionCodeResponseDTO[];
    qualitativeQicCode: SrQICCodes[];
    partNumberValidations: string[];
    capabilityValidations: string[];
    supplierTypeValidations: string[];
    commodityCodeValidations: string[];
    activeOrCalendarMonths: Record<string,string>;
    certValue: Record<string,string>;
    RateMethod: Record<string,string>;
    PoRateMethods: Record<string,string>;
    ratingOptions: Record<string,string>;
    SkipLotRatingOptions: Record<string,string>;
    alertUseRateOptions: Record<string,string>;
    caStatusRates: Record<string,string>;
    isCategoryUpdating: boolean;
    isCategoryDeleting: boolean;
    isNcScaleUpdating: boolean;
    isRecScaleUpdating: boolean;
    isPoScaleUpdating: boolean;
    isQicWeightsUpdating: boolean;
    isCommentsUpdating: boolean;
    isAttachmentUpdating: boolean;
    srCategory: string;
    srCategoryRevision: number;
    qiTotal: number;
    updatePnCert: boolean;
    isSrCategroyUpdated: boolean;
    UpdateWarningMessage: string;
    deliveryTotal: number;
    qualityTotal: number;
    overallTotal: number;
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
    caPoints: number;
    caLatePoints: number;
    caLateFlwPnts: number;
    includeLateTasks: string;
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
    ncWeightPieces: number;
    ncWeightLots: number;
    useNcScales: string;
    includeDpmoCalc: string;
    alwNcpcsGtNcqty: string;
    commentOriginal: string;
    commentsMtsn: number;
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
    pnValidate: string;
    capabilityValidate: string;
    vendorTypeValidate: string;
    commodityValidate: string;
    partStatusEffectiveFrom: string;
    partStatusEffectiveTo: string;
    parentVNumberValidate: string;
    ratingAlertUser: string;
    alertRatingPercnt: number;
    alertUseRate: string;
    gblDlvrPrfmTrgt: number;
    gblQltyPrfmTrgt: number;
    poRateMethod: string;
    poPurchaseTypes: string;
    poEarlyShipDays: number;
    poLateShipDays: number;
    usePoDateScheduled: string;
    usePoDatePromised: string;
    usePoDateMRP: string;
    poNullDateOntime: string;
    lockParentVNumberFld: string;
    updatePnCertWarning: string;
    tabElementId: string;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    checkForDupInNcScale: (options: any) => boolean;
    checkForDupInRecScale: (options: any) => boolean;
    checkForDupInQicWeights: (options: any) => boolean;
    checkForDupInPoScale: (options: any) => boolean;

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
    @ViewChild("commentsHtmlEditor") commentsHtmlEditor: DxHtmlEditorComponent;
    @ViewChild('commentAttachment') commentAttachment: TipAttachmentBarComponent;
    
    constructor(supplierCategoryService: SupplierCategoryService, domain: SupplierCategoryDomain, tipSharedService: TipSharedService) {
        super('supplierCategory', domain, supplierCategoryService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        if (!!this.tipSharedService.stateInfoService.getCurrentState().includes("suppliercategoryuiconfig")) {
            $("#list").css("display", "block");
            $("#listTab").addClass("active").css("height", "40px");
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
        super.activate();
        this.goingToState = null;
        this.uiConfigTabActive = false;
        /*Based on menu item access set following flag*/
        if (!this.userData.menuAccessMap.SRfrmSrSetup468) {
            this.gridCanEdit = false;
            this.domain.isSrSetupReadOnly = true;
            this.domain.isHeaderDisabled = true;
            this.warningMessage = this.getVariMessage('NOT_AUTH_ACCESS_SR_SETUP_WARNING_MESSAGE');
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.SRfrmSrSetup468.accessType == "E") {
            this.gridCanEdit = true;
            this.domain.isSrSetupReadOnly = this.isSrSetupReadOnly();
            this.domain.isHeaderDisabled = false;
        } else if (this.userData.menuAccessMap.SRfrmSrSetup468.accessType == "V") {
            this.gridCanEdit = false;
            this.domain.isSrSetupReadOnly = true;
            this.domain.isHeaderDisabled = true;
        }

        this.partNumberValidations = [ "L", "V" ];
        this.capabilityValidations = [ "O", "L", "V" ];
        this.supplierTypeValidations = [ "O", "L", "V", "N" ];
        this.commodityCodeValidations = [ "O", "L", "V", "N" ];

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
        
        this.recDeliveryGridCanEdit = this.gridCanEdit;
        this.poScaleGridCanEdit = this.gridCanEdit;
        this.historyGridCanEdit = false;
        this.categoryListgridCanEdit = this.gridCanEdit;
        this.qicWeightsGridCanEdit = this.gridCanEdit;
        this.ncScaleGridCanEdit = this.gridCanEdit;

        this.errorWindowDirector = null;

        this.loginIdFindFromData = '';
        this.selectedTab = '';
        this.shouldPreventProcessError = false;

        //Check for duplicate fields in column when inserting or editing grid.
        this.checkForDupInNcScale = (options) => {
            let rowOptions = options.validator.element().parent().data('options');
            if (rowOptions.inserted && this.ncScaleData && this.ncScaleData.length > 0) {
                let dupCount: SrNcScale[] = this.ncScaleData.filter((el) => {
                    return el.ncDisposition == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.getVariMessage('DUPLICATE_RECORD_IN_GRID');
                    return false;
                } else {
                    return true;
                }
            } else {
                return true;
            }
        };
        this.checkForDupInRecScale = (options) => {
            let rowOptions = options.validator.element().parent().data('options');
            if (rowOptions.inserted && this.recDeliveryScaleData && this.recDeliveryScaleData.length > 0) {
                let dupCount: SrDelScale[] = this.recDeliveryScaleData.filter((el) => {
                    return el.daysEarlyLate == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.getVariMessage('DUPLICATE_RECORD_IN_GRID');
                    return false;
                } else {
                    return true;
                }
            } else {
                return true;
            }
        };
        this.checkForDupInQicWeights = (options) => {
            let rowOptions = options.validator.element().parent().data('options');
            if (rowOptions.inserted && this.qicWeightsData && this.qicWeightsData.length > 0) {
                let dupCount: SrQicWeights[] = this.qicWeightsData.filter((el) => {
                    return el.qicCode == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.getVariMessage('DUPLICATE_RECORD_IN_GRID');
                    return false;
                } else {
                    return true;
                }
            } else {
                return true;
            }
        };
        this.checkForDupInPoScale = (options) => {
            let rowOptions = options.validator.element().parent().data('options');
            if (rowOptions.inserted && this.poDeliveryScaleData && this.poDeliveryScaleData.length > 0) {
                let dupCount: SrPoScale[] = this.poDeliveryScaleData.filter((el) => {
                    return el.daysEarlyLate == options.value;
                });
                if (dupCount.length > 0) {
                    options.rule.message = this.getVariMessage('DUPLICATE_RECORD_IN_GRID');
                    return false;
                } else {
                    return true;
                }
            } else {
                return true;
            }
        };

        this.srCategorySpecificData = {};
        this.isCategoryUpdating = false;
        this.isCategoryDeleting = false;
        this.setUpdatingFlagsToFalse();
        this.initAttachmentBars();
        this.setLanguageAfterInit();
        
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.categoryListGridHelper = new GridHelper(this.dataService, this.categoryListGridContainer, this.categoryListGridGenericName, this.categoryListGrid.getGridInstance());
        this.categoryListGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
       );
        
        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('suppliercategoryuiconfig')) {
            this.loadListGrid();
        }
        this.ncScaleGridConfig = this.ncGetGridConfig();
        this.categoryListGridConfig = this.listGetGridConfig();
        this.recDeliveryScaleGridConfig = this.getReceivingScaleFactorsGridConfig();
        this.poDeliveryGridConfig = this.getPoScaleFactorsGridConfig();
        this.historyGridConfig = this.getHistoryGridConfig();
        this.qicWeightsGridConfig = this.getQualitativeScaleFactorsGridConfig();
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
        this.domain.allAttachmentBars = [ this.commentAttachment ];
    }

    ncGetGridConfig(): TipGridConfig<SrNcScale> {
        let gridConfig: TipGridConfig<SrNcScale> = GridComponent.getGridDefaultConfig(this.ncScaleGridContainer);
        gridConfig['columns'] = this.supplierCategoryService.getDispositionScaleFactorsGridColumns(this.vari[0], this.checkForDupInNcScale);
        gridConfig['editing'] = {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        gridConfig['customizeColumns'] = (columns) => {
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
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            e.component.columnOption("ncDisposition", "allowEditing", false);
        };
        gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.isNcScaleUpdating = true;
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("ncDisposition", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory = this.srCategory;
        };
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.isNcScaleUpdating = true;
            this.ncScaleData.length == 0 ? this.ncScaleData.push(e.data) : this.ncScaleData;
        };
        gridConfig.stateStoring = this.ncScaleGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ncScaleGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    listGetGridConfig(): TipGridConfig<SrCategoryDTO> {
        let gridConfig: TipGridConfig<SrCategoryDTO> = GridComponent.getGridDefaultConfig(this.categoryListGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.supplierCategoryService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] = {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            $log.info('list onContentReady', e);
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
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('list onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedCategoryRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.categoryListGridData.indexOf(e.selectedRowsData[0]);
            }
            this.historyGridData = [];
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('list onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let dataGrid: dxDataGrid = this.historyGrid.getGridInstance();
                this.historyGridData = [];
                dataGrid.refresh();
                if (this.domain.categoryListGridData && e.data) {
                    this.domain.currentRecordIndex = this.domain.categoryListGridData.indexOf(e.data);
                    this.domain.currentSelectedCategoryRecord = e.data;
                    if (gridDoubleClick(e)) {
                        setTimeout(()=> {
                            $('#genTab').trigger('click');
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

    loadListGrid(): void {
        let params: SrCategoryListRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.supplierCategoryService.getSupplierCategoryListData(params).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.uiRouter.stateService.go('error', { "data": data.message });
            }
            this.domain.originalCategoryListGridData = data.srCategoryList;
            this.domain.currentRecordIndex = -1;
            this.domain.currentSelectedCategoryRecord = null;
            this.domain.gridSettings = {};
            // $log.info('RESULTS: ', this.categoryListGridData);
            if (this.domain.originalCategoryListGridData) {
                this.getSrCategoryData(this.domain.originalCategoryListGridData[0]);
            }
            this.activateListTab();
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
            $log.info('getSrCategoryData: ', data);
            if (data.message) {
                this.uiRouter.stateService.go('error', { "data": data.message });
            } else {
                this.srCategorySpecificData = data;
                $log.info('SrCategory Specific Data : ', this.srCategorySpecificData);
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
        this.srCategory = this.srCategorySpecificData.supplierCategory.srCategory;
        this.srCategoryDesc = this.srCategorySpecificData.supplierCategory.srCategoryDesc;
        this.calcActiveOrCal = this.srCategorySpecificData.supplierCategory.calcActiveOrCal;
        this.dormantInactiveMonths = this.srCategorySpecificData.supplierCategory.dormantInactiveMonths;
        this.srCertFromSmPn = this.srCategorySpecificData.supplierCategory.srCertFromSmPn;
        this.srCategoryRevision = this.srCategorySpecificData.supplierCategory.srCategoryRev;
        this.srCategoryRevisionBy = this.srCategorySpecificData.supplierCategory.revisedBy;
        this.srCategoryDateRevised = this.srCategorySpecificData.supplierCategory.revisionDate;
        this.defaultInternalContact1 = this.srCategorySpecificData.supplierCategory.defaultInternalContact1;
        this.defaultInternalContact2 = this.srCategorySpecificData.supplierCategory.defaultInternalContact2;
        this.certCreditAmount = this.srCategorySpecificData.supplierCategory.certCreditAmount;
        this.certCreditPercnt = this.srCategorySpecificData.supplierCategory.certCreditPercnt;
        this.bidcalcUseRate = this.srCategorySpecificData.supplierCategory.bidcalcUseRate;
        this.useInSkipLot = this.srCategorySpecificData.supplierCategory.useInSkipLot;
        this.useInSkipLotOriginal = this.srCategorySpecificData.supplierCategory.useInSkipLot;
        // this.setResetCategoryForSkipLot = this.srCategorySpecificData.supplierCategory.setResetCategoryForSkipLot;
        // this.setOrResetFlag = this.srCategorySpecificData.supplierCategory.setOrResetFlag;
        this.skipLotRequiredRating = this.srCategorySpecificData.supplierCategory.skipLotRequiredRating;
        this.skipLotUseRating = this.srCategorySpecificData.supplierCategory.skipLotUseRating;
        this.skipFrequency = this.srCategorySpecificData.supplierCategory.skipFrequency;
        this.qualLotsReq = this.srCategorySpecificData.supplierCategory.qualLotsReq;
        this.overrideDays = this.srCategorySpecificData.supplierCategory.overrideDays;
        this.lowRatingDisableSkipLot = this.srCategorySpecificData.supplierCategory.lowRatingDisableSkipLot;
        this.lowRatingResetQualLots = this.srCategorySpecificData.supplierCategory.lowRatingResetQualLots;
        this.carryoverForNoActiv = this.srCategorySpecificData.supplierCategory.carryoverForNoActiv;
        this.valueForNoActiv = this.srCategorySpecificData.supplierCategory.valueForNoActiv;
        this.carryoverForNoRecpt = this.srCategorySpecificData.supplierCategory.carryoverForNoRecpt;
        this.valueForNoRecpt = this.srCategorySpecificData.supplierCategory.valueForNoRecpt;
        this.caStatusRate = this.srCategorySpecificData.supplierCategory.caStatusRate;
        this.useCaCcaCode = this.srCategorySpecificData.supplierCategory.useCaCcaCode;
        this.ncAllowNegative = this.srCategorySpecificData.supplierCategory.ncAllowNegative;

        //History
        this.historyGridData = this.srCategorySpecificData.supplierCategoryHist;

        // caTab
        this.caPoints = this.srCategorySpecificData.supplierCategory.caPoints;
        this.caLatePoints = this.srCategorySpecificData.supplierCategory.caLatePoints;
        this.caLateFlwPnts = this.srCategorySpecificData.supplierCategory.caLateFlwPnts;
        this.includeLateTasks = this.srCategorySpecificData.supplierCategory.includeLateTasks;

        //Receiving
        this.recDeliveryScaleData = this.srCategorySpecificData.deliveryScale;
        this.winOrScaleDel = this.srCategorySpecificData.supplierCategory.winOrScaleDel;
        this.recPurchaseTypes = this.srCategorySpecificData.supplierCategory.recPurchaseTypes;
        this.riWeightPieces = this.srCategorySpecificData.supplierCategory.riWeightPieces;
        this.riWeightLots = this.srCategorySpecificData.supplierCategory.riWeightLots;
        this.riDelivPieces = this.srCategorySpecificData.supplierCategory.riDelivPieces;
        this.riDelivLots = this.srCategorySpecificData.supplierCategory.riDelivLots;
        this.earlyShipDays = this.srCategorySpecificData.supplierCategory.earlyShipDays;
        this.lateShipDays = this.srCategorySpecificData.supplierCategory.lateShipDays;
        this.useRecDateScheduled = this.srCategorySpecificData.supplierCategory.useRecDateScheduled;
        this.useRecDatePromised = this.srCategorySpecificData.supplierCategory.useRecDatePromised;
        this.useRecDateMRP = this.srCategorySpecificData.supplierCategory.useRecDateMRP;
        this.nullDateOntime = this.srCategorySpecificData.supplierCategory.nullDateOntime;
        this.qualUsesDateRec = this.srCategorySpecificData.supplierCategory.qualUsesDateRec;
        this.useWorkDays = this.srCategorySpecificData.supplierCategory.useWorkDays;

        //Nonconformance
        this.ncScaleData = this.srCategorySpecificData.ncScale;
        this.ncWeightPieces = this.srCategorySpecificData.supplierCategory.ncWeightPieces;
        this.ncWeightLots = this.srCategorySpecificData.supplierCategory.ncWeightLots;
        this.useNcScales = this.srCategorySpecificData.supplierCategory.useNcScales;
        this.includeDpmoCalc = this.srCategorySpecificData.supplierCategory.includeDpmoCalc;
        this.ncDispositionCodes = this.srCategorySpecificData.dispositionCodes;
        this.alwNcpcsGtNcqty = this.srCategorySpecificData.supplierCategory.alwNcpcsGtNcqty;

        //Comments
        this.comment = this.srCategorySpecificData.srCategoryComment;
        this.commentOriginal = this.srCategorySpecificData.srCategoryComment;
        this.commentAttachSettings.attachmentGrp = this.srCategorySpecificData.supplierCategory.attachmentGrp;
        this.commentsMtsn = this.srCategorySpecificData.supplierCategory.commentsMtsn;

        // blendedRating
        this.receivingDeliveryWeight = this.srCategorySpecificData.supplierCategory.receivingDeliveryWeight;
        this.poLineDeliveryWeight = this.srCategorySpecificData.supplierCategory.poLineDeliveryWeight;
        this.qualitativeAnalysisWeight = this.srCategorySpecificData.supplierCategory.qualitativeAnalysisWeight;
        this.qriQual = this.srCategorySpecificData.supplierCategory.qriQual;
        this.finalNcRatingWeight = this.srCategorySpecificData.supplierCategory.finalNcRatingWeight;
        this.qca = this.srCategorySpecificData.supplierCategory.qca;
        this.dpmoWeight = this.srCategorySpecificData.supplierCategory.dpmoWeight;
        this.rriDel = this.srCategorySpecificData.supplierCategory.rriDel;
        this.poLineDeliveryWeightOverall = this.srCategorySpecificData.supplierCategory.poLineDeliveryWeightOverall;
        this.qualitativeAnalysisWeightOverall = this.srCategorySpecificData.supplierCategory.qualitativeAnalysisWeightOverall;
        this.rriQual = this.srCategorySpecificData.supplierCategory.rriQual;
        this.finalNcRatingWeightOverall = this.srCategorySpecificData.supplierCategory.finalNcRatingWeightOverall;
        this.rca = this.srCategorySpecificData.supplierCategory.rca;
        this.dpmoWeightOverall = this.srCategorySpecificData.supplierCategory.dpmoWeightOverall;

        // validation
        this.pnValidate = this.srCategorySpecificData.supplierCategory.pnValidate;
        this.capabilityValidate = this.srCategorySpecificData.supplierCategory.capabilityValidate;
        this.vendorTypeValidate = this.srCategorySpecificData.supplierCategory.vendorTypeValidate;
        this.commodityValidate = this.srCategorySpecificData.supplierCategory.commodityValidate;
        this.partStatusEffectiveFrom = this.srCategorySpecificData.supplierCategory.partStatusEffectiveFrom;
        this.partStatusEffectiveTo = this.srCategorySpecificData.supplierCategory.partStatusEffectiveTo;
        this.parentVNumberValidate = this.srCategorySpecificData.supplierCategory.parentVNumberValidate;

        // reporting
        this.ratingAlertUser = this.srCategorySpecificData.supplierCategory.ratingAlertUser;
        this.alertRatingPercnt = this.srCategorySpecificData.supplierCategory.alertRatingPercnt;
        this.alertUseRate = this.srCategorySpecificData.supplierCategory.alertUseRate;
        this.gblDlvrPrfmTrgt = this.srCategorySpecificData.supplierCategory.gblDlvrPrfmTrgt;
        this.gblQltyPrfmTrgt = this.srCategorySpecificData.supplierCategory.gblQltyPrfmTrgt;

        //PO
        this.poDeliveryScaleData = this.srCategorySpecificData.srPoScale;
        this.poRateMethod = this.srCategorySpecificData.supplierCategory.poRateMethod || "";
        this.poPurchaseTypes = this.srCategorySpecificData.supplierCategory.poPurchaseTypes;
        ////this.poDelivPieces = this.srCategorySpecificData.supplierCategory.poDelivPieces;
        ////this.poDelivLots = this.srCategorySpecificData.supplierCategory.poDelivLots;
        this.poEarlyShipDays = this.srCategorySpecificData.supplierCategory.poEarlyShipDays;
        this.poLateShipDays = this.srCategorySpecificData.supplierCategory.poLateShipDays;
        this.usePoDateScheduled = this.srCategorySpecificData.supplierCategory.usePoDateScheduled;
        this.usePoDatePromised = this.srCategorySpecificData.supplierCategory.usePoDatePromised;
        this.usePoDateMRP = this.srCategorySpecificData.supplierCategory.usePoDateMRP;
        this.poNullDateOntime = this.srCategorySpecificData.supplierCategory.poNullDateOntime;
        //Qualitative
        this.qualitativeQicCode = this.srCategorySpecificData.srQicCodes;
        this.qualitativeQicCode.sort((a, b) => (a.qicCode > b.qicCode) ? 1 : -1);

        this.qicWeightsData = this.srCategorySpecificData.srQicWeights;
        this.qualitativeTotal(this.qicWeightsData);

        //Lock
        this.lockParentVNumberFld = this.srCategorySpecificData.supplierCategory.lockParentVNumberFld;

        if (!this.userData.menuAccessMap.SRfrmSrSetup468) {
            this.gridCanEdit = false;
            this.domain.isSrSetupReadOnly = true;
            this.domain.isHeaderDisabled = true;
            this.warningMessage = this.getVariMessage('NOT_AUTH_ACCESS_SR_SETUP_WARNING_MESSAGE');
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.SRfrmSrSetup468.accessType == "E") {
            if (this.srCategorySpecificData.supplierCategory.businessUnit == this.userData.businessUnit) {
                this.gridCanEdit = true;
                this.domain.isSrSetupReadOnly = false;
                this.domain.isHeaderDisabled = false;
            } else {
                this.gridCanEdit = false;
                this.domain.isSrSetupReadOnly = true;
                this.domain.isHeaderDisabled = false;
            }
        } else if (this.userData.menuAccessMap.SRfrmSrSetup468.accessType == "V") {
            this.gridCanEdit = false;
            this.domain.isSrSetupReadOnly = true;
            this.domain.isHeaderDisabled = true;
        }
    }

    updateCategoryList(): void {
        let supplierCategory: SrSetup =  this.domain.srCategorySpecificData.supplierCategory;
        let supplierCategoryInfo: SrCategoryDTO = {};
        supplierCategoryInfo.srSetupPk = supplierCategory.srSetupPk;
        supplierCategoryInfo.srCategory = supplierCategory.srCategory;
        supplierCategoryInfo.srCategoryDesc = supplierCategory.srCategoryDesc;
        supplierCategoryInfo.revisionDate = supplierCategory.revisionDate;
        supplierCategoryInfo.revisedBy = supplierCategory.revisedBy;
        supplierCategoryInfo.srCategoryRev = supplierCategory.srCategoryRev;
        supplierCategoryInfo.businessUnit = supplierCategory.businessUnit;

        this.domain.categoryListGridData[this.domain.currentRecordIndex] = supplierCategoryInfo;
        let index: number = this.domain.originalCategoryListGridData.findIndex(record => record.srCategory == supplierCategoryInfo.srCategory && record.businessUnit == supplierCategoryInfo.businessUnit);
        if (index != -1) {
            this.domain.originalCategoryListGridData.splice(index, 1, supplierCategoryInfo);
        }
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
        this.calcActiveOrCal = "";
        this.dormantInactiveMonths = null;
        this.srCertFromSmPn = "";
        this.srCategoryRevision = null;
        this.srCategoryRevisionBy = "";
        this.srCategoryDateRevised = "";
        this.certCreditAmount = null;
        this.certCreditPercnt = null;
        this.bidcalcUseRate = "";
        this.useInSkipLot = "F";
        this.setResetCategoryForSkipLot = false;
        this.setOrResetFlag = "";
        this.skipLotUseRating = "";
        this.skipFrequency = null;
        this.qualLotsReq = null;
        this.overrideDays = null;
        this.lowRatingDisableSkipLot = "F";
        this.lowRatingResetQualLots = "F";
        this.defaultInternalContact1 = "";
        this.defaultInternalContact2 = "";
        this.carryoverForNoActiv = "T";
        this.valueForNoActiv = null;
        this.carryoverForNoRecpt = "T";
        this.valueForNoRecpt = null;
        this.caStatusRate = "";
        this.useCaCcaCode = "F";
        this.ncAllowNegative = "F";

        // caTab
        this.caPoints = null;
        this.caLatePoints = null;
        this.caLateFlwPnts = null;
        this.includeLateTasks = "F";

        //Receiving

        this.winOrScaleDel = "";
        this.recPurchaseTypes = "";
        this.riWeightPieces = null;
        this.riWeightLots = null;
        this.riDelivPieces = null;
        this.riDelivLots = null;
        this.earlyShipDays = null;
        this.lateShipDays = null;
        this.useRecDateScheduled = "F";
        this.useRecDatePromised = "F";
        this.useRecDateMRP = "F";
        this.nullDateOntime = "";
        this.qualUsesDateRec = "F";
        this.useWorkDays = "F";

        //Nonconformance
        this.ncWeightPieces = null;
        this.ncWeightLots = null;
        this.useNcScales = "F";
        this.includeDpmoCalc = "F";
        this.alwNcpcsGtNcqty = "T";

        //Comments
        this.comment = "";
        this.commentAttachSettings.attachmentGrp = 0;
        this.commentsMtsn = 0;

        // blendedRating
        this.receivingDeliveryWeight = null;
        this.poLineDeliveryWeight = null;
        this.qualitativeAnalysisWeight = null;
        this.qriQual = null;
        this.finalNcRatingWeight = null;
        this.qca = null;
        this.dpmoWeight = null;
        this.rriDel = null;
        this.poLineDeliveryWeightOverall = null;
        this.qualitativeAnalysisWeightOverall = null;
        this.rriQual = null;
        this.finalNcRatingWeightOverall = null;
        this.rca = null;
        this.dpmoWeightOverall = null;

        // validation
        this.pnValidate = "";
        this.capabilityValidate = "";
        this.vendorTypeValidate = "";
        this.commodityValidate = "";
        this.partStatusEffectiveFrom = "";
        this.partStatusEffectiveTo = "";
        //// this.parentVNumberValidate = "";

        // reporting
        this.ratingAlertUser = "";
        this.alertRatingPercnt = null;
        this.alertUseRate = "";
        this.gblDlvrPrfmTrgt = null;
        this.gblQltyPrfmTrgt = null;

        //PO
        this.poRateMethod = "";
        this.poPurchaseTypes = "";
        ////this.poDelivPieces = "";
        ////this.poDelivLots = "";
        this.poEarlyShipDays = null;
        this.poLateShipDays = null;
        this.usePoDateScheduled = "F";
        this.usePoDatePromised = "F";
        this.usePoDateMRP = "F";
        this.poNullDateOntime = "F";

        this.setDefaultValues();
    }

    getReceivingScaleFactorsGridConfig(): TipGridConfig<SrDelScale> {
        let receivingGridConfig: TipGridConfig<SrDelScale> = GridComponent.getGridDefaultConfig(this.recDeliveryGridContainer);
        receivingGridConfig['columns'] = this.supplierCategoryService.getReceivingScaleFactorsGridColumns(this.vari[0], this.checkForDupInRecScale);
        receivingGridConfig['editing'] = {
            "mode": 'row'
        };
        receivingGridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        receivingGridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", false);
        };
        receivingGridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.isRecScaleUpdating = true;
        };
        receivingGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory = e.data.srCategory.toUpperCase();
        };
        receivingGridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.isRecScaleUpdating = true;
            this.recDeliveryScaleData.length == 0 ? this.recDeliveryScaleData.push(e.data) : this.recDeliveryScaleData;
        };

        return receivingGridConfig;
    }

    getPoScaleFactorsGridConfig(): TipGridConfig<SrPoScale> {
        let poGridConfig:TipGridConfig<SrPoScale> = GridComponent.getGridDefaultConfig(this.poDeliveryGridContainer);
        poGridConfig['columns'] = this.supplierCategoryService.getPOScaleFactorsGridColumns(this.vari[0], this.checkForDupInPoScale);
        poGridConfig['editing'] = {
            "mode": 'row'
        };

        poGridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };

        poGridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", false);
        };

        poGridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.isPoScaleUpdating = true;
            this.updateField();
        };

        poGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("daysEarlyLate", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory = e.data.srCategory.toUpperCase();
        };

        poGridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
        };

        poGridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.isPoScaleUpdating = true;
            this.updateField();
        };

        poGridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);
            this.isPoScaleUpdating = true;
            this.updateField();
        };

        poGridConfig.stateStoring = this.poDeliveryGridHelper.initGridStateStoring();
        poGridConfig.toolbar = this.poDeliveryGridHelper.getToolBarConfig(poGridConfig.columns);

        return poGridConfig;
    }

    getHistoryGridConfig(): TipGridConfig<SrSetupHist> {
        let historyGridConfig: TipGridConfig<SrSetupHist> = GridComponent.getGridDefaultConfig(this.historyGridContainer);
        historyGridConfig['columns'] = this.supplierCategoryService.getHistoryGridColumns(this.vari[0]);
        historyGridConfig['editing'] = {
            "mode": 'row'
        };
        historyGridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        let superOnContentReady = historyGridConfig.onContentReady;
        historyGridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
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
        historyGridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        historyGridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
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
                    this.uiRouter.stateService.go('error', { "data": data.message });
                }
                this.historyCommentsData = data.text;
                $log.info('historyCommentsDataResult: ', this.historyCommentsData);
            });
        } else {
            this.historyCommentsData = "";
        }
    }

    getQualitativeScaleFactorsGridConfig(): TipGridConfig<SrQicWeights> {
        let qualitativeGridConfig: TipGridConfig<SrQicWeights> = GridComponent.getGridDefaultConfig(this.qicWeightsGridContainer);
        qualitativeGridConfig['columns'] = this.supplierCategoryService.getQualitativeScaleFactorsGridColumns(this.vari[0], this.checkForDupInQicWeights);
        qualitativeGridConfig['editing'] = {
            "mode": 'row'
        };
        qualitativeGridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        qualitativeGridConfig['customizeColumns'] = (columns) => {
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
        qualitativeGridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            e.component.columnOption("qicCode", "allowEditing", false);
            this.updateQualitativeGridEditFlags();
        };
        qualitativeGridConfig['onRowUpdating'] = (e) => {
            $log.info('onRowUpdating', e);
        };
        qualitativeGridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.qualitativeTotal(this.qicWeightsData);
            //// if (this.qiTotal != 100) {
            ////     this.warningMessage = this.getVariMessage('QUALITATIVE_WEIGHTS_WARNING_MESSAGE');
            ////     showModal('#warningMess');
            //// }
            this.updateQualitativeGridEditFlags();
        };
        qualitativeGridConfig['onRowRemoving'] = (e) => {
            ////using direct calculation on removing instead of qualitativeTotal
            ////reason explained in comment block for "onRowInserting" AEF 3/14/2018
            $log.info('onRowRemoving', e);
            // this.qiTotal = parseInt(this.qiTotal) - parseInt(e.data.qicWeight);
            this.qiTotal = this.qiTotal - e.data.qicWeight;
            this.updateQualitativeGridEditFlags();
            //// if (this.qiTotal != 100) {
            ////     this.warningMessage = this.getVariMessage('QUALITATIVE_WEIGHTS_WARNING_MESSAGE');
            ////     showModal('#warningMess');
            //// }
        };
        qualitativeGridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);
            e.component.refresh();
        };
        qualitativeGridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("qicCode", "allowEditing", true);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.srCategory =  lodash.toUpper(this.srCategory);
            this.updateQualitativeGridEditFlags();
        };
        qualitativeGridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            ////there was a bug as follows: onRowInserted and onRowRemoved handler events were firing at awkward times
            ////instead of ALL the time.
            ////this code allows the total to be calculated properly regardless, since inserting and removing always fired.
            ////the actual "rowInserted" method which is part of the grid will always "push" the data into qicWeightsData.
            ////for RowRemoving. the item is not actually removed yet, so the total needs to be updated from there as well.
            ////AEF 3/14/2018
            if (this.qiTotal == null) {
                this.qiTotal = 0;
            }
            // this.qiTotal = parseInt(this.qiTotal) + parseInt(e.data.qicWeight);
            this.qiTotal = this.qiTotal + e.data.qicWeight;
            this.updateQualitativeGridEditFlags();
            //// if (this.qiTotal != 100) {
            ////     this.warningMessage = this.getVariMessage('QUALITATIVE_WEIGHTS_WARNING_MESSAGE');
            ////     showModal('#warningMess');
            //// }
        };
        qualitativeGridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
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

    // parseFloat(val): number {
    //     return isNaN(parseFloat(val)) ? 0 : parseFloat(val);
    // }

    //this method is use for making total of Qualitative Grid data.
    qualitativeTotal(data: SrQicWeights[]): void {
        let total: number = 0;
        if (data.length > 0) {
            for (let item of data) {
                total += item.qicWeight;
                this.qiTotal = total;
            }
        } else {
            this.qiTotal = null;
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
            $log.info('Received: ', data);
            let message: string = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                //// defer.resolve();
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
            this.categoryListGridDataSource.refreshMapSource();
            this.updateGridRow();
            this.getSrCategoryData(this.domain.currentSelectedCategoryRecord);
        }
        if (this.domain.originalCategoryListGridData.length == 0) {
            this.domain.currentSelectedCategoryRecord = null;
        }
    }

    donotUpdatePnCert(): void {
        this.updatePnCert = false;
        this.saveSrCategory();
    }

    addNewSrCategory(): void {
        this.domain.isSrSetupReadOnly = false;
        this.domain.isCategoryCreating = true;
        this.domain.dataModified();
        this.domain.currentSelectedCategoryRecord = null;
        this.domain.setOriginalSrCategorySpecificData(this.domain.srCategorySpecificData);
        this.emptyCategoryInfo();
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('suppliercategoryuiconfig')) {
            this.uiRouter.stateService.go('app.suppliercategory');
        }
        setTimeout(()=> {
            $('#genTab').trigger('click');
        });
    }

    saveData(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.validateAndSaveSrCategory();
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

    cancelData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
            this.srCategorySpecificData = lodash.cloneDeep(this.domain.originalSrCategorySpecificData);
            this.domain.srCategorySpecificData = lodash.cloneDeep(this.domain.originalSrCategorySpecificData);
            this.updateCategoryInfo();
            this.refreshUpdatedGrids();
            this.setUpdatingFlagsToFalse();
            this.domain.resetDataModifiedFlags();
            this.domain.isCategoryCreating = false;
            this.domain.localizationService.cancelChanges();
            setTimeout(()=>{
                this.domain.dispatchEvent('CANCEL_SR_CATEGORY_UI_CONFIG_CHANGES');
            }, 100);
        });
    }

    validateAndSaveSrCategory(): void {
        if (this.useInSkipLot == "T" && (this.useInSkipLotOriginal == "F" || !this.useInSkipLotOriginal)) {
            this.updatePnCert = true;
            this.updatePnCertWarning = this.getVariMessage('CONFIRM_SKIPLOT_PROCESSING');
            showModal('#updatePnCertWarning');
        } else {
            this.saveSrCategory();
        }
    }

    setValuesFromDomain(): void {
        this.vendorTypeValidate = lodash.get(this.domain, 'srCategorySpecificData.supplierCategory.vendorTypeValidate');
        this.lockParentVNumberFld = lodash.get(this.domain, 'srCategorySpecificData.supplierCategory.lockParentVNumberFld');
        this.parentVNumberValidate = lodash.get(this.domain, 'srCategorySpecificData.supplierCategory.parentVNumberValidate');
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
            // "useCaCcaCode":                     this.useCaCcaCode,
            // "ncAllowNegative":                  this.ncAllowNegative,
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
            ////"poDelivPieces":                    this.poDelivPieces,
            ////"poDelivLots":                      this.poDelivLots,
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
            "lockParentVNumberFld":             this.lockParentVNumberFld,
            "parentVNumberValidate":            this.parentVNumberValidate
        };

        let isValidSrCategory: boolean = this.validateSrcategorySetup();
        if (!isValidSrCategory) {
            // No need to reload tab when validation fails.
            this.shouldPreventProcessError = true;
            this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        } else {
            this.supplierCategoryService.saveSrCategory(params).subscribe(data => {
                $log.info('saveSrCategory: ', data);
                let message: string = data.message;
                if (message) {
                    if (data.messageType == "INFO") {
                        // Redirect to List screen and refresh the controller
                        this.warningMessage = this.vari[0][message];
                        showModal('#skiplotWarningMess');
                    } else {
                        if (this.vari[0][message]) {
                            this.warningMessage = this.vari[0][message];
                        } else {
                            this.warningMessage = message;
                        }
                        showModal('#warningMess');
                    }
                } else if (this.goingToState && !this.goingToSelfState()) { //to reload the list while saving from ui config state.
                    this.setUpdatingFlagsToFalse();
                    this.domain.isCategoryCreating = false;
                    this.domain.resetDataModifiedFlags();
                    this.uiRouter.stateService.go(this.goingToState);
                } else {
                    this.setUpdatingFlagsToFalse();
                    if (this.domain.isCategoryCreating) {
                        this.domain.categoryListGridData = this.domain.categoryListGridData ? this.domain.categoryListGridData : [];
                        let categoryObj: SrCategoryDTO = {
                            "srCategory":   this.srCategory.toUpperCase(),
                            "businessUnit": params.businessUnit
                        };
                        this.domain.categoryListGridData.push(categoryObj);
                        this.domain.originalCategoryListGridData.push(categoryObj);
                        this.domain.currentRecordIndex = this.domain.categoryListGridData.length - 1;
                    }
                    this.domain.isCategoryCreating = false;
                    this.domain.resetDataModifiedFlags();
                    // let categoryInfo = {};
                    // categoryInfo.srCategory = params.srCategory;
                    // categoryInfo.businessUnit = params.businessUnit;
                    this.domain.shouldUpdateCategoryList = true;
                    this.domain.currentSelectedCategoryRecord = this.domain.categoryListGridData[this.domain.currentRecordIndex];
                    // this.domain.dispatchEvent('SR_CATEGORY_UI_CONFIG_LOADED', categoryInfo);
                    this.getSrCategoryData(this.domain.currentSelectedCategoryRecord)
                        .then(() => {
                            if (this.domain.currentSelectedCategoryRecord) {
                                this.domain.currentSelectedCategoryRecord = this.domain.categoryListGridData.find(r => r.srCategory == this.domain.currentSelectedCategoryRecord.srCategory && r.businessUnit == this.domain.currentSelectedCategoryRecord.businessUnit);
                                let dataGrid: dxDataGrid =this.categoryListGrid.getGridInstance();
                                if (dataGrid) {
                                    dataGrid.selectRows([this.domain.currentSelectedCategoryRecord], false);
                                }
                                this.getSrCategoryData(this.domain.currentSelectedCategoryRecord);
                            }
                        });
                }
            });
        }
    }

    validateSrcategorySetup(): boolean {
        this.warningMessage = "";
        // let riTotal = parseInt(this.piecesLotsTotal(this.riDelivPieces, this.riDelivLots));
        // let riQualityTotal = parseInt(this.piecesLotsTotal(this.riWeightPieces, this.riWeightLots));
        // let ncTotal = parseInt(this.piecesLotsTotal(this.ncWeightPieces, this.ncWeightLots));
        let riTotal: number = this.piecesLotsTotal(this.riDelivPieces, this.riDelivLots);
        let riQualityTotal: number = this.piecesLotsTotal(this.riWeightPieces, this.riWeightLots);
        let ncTotal: number = this.piecesLotsTotal(this.ncWeightPieces, this.ncWeightLots);
        ////let poTotal = parseInt(this.piecesLotsTotal(this.poDelivPieces, this.poDelivLots));
        /*
        if (this.setResetCategoryForSkipLot == 'true') {
            if (this.setOrResetFlag !== "set") {
                this.warningMessage = this.getVariMessage('GENERAL_SET_RADIO_WARNING_MESSAGE');
            }
            else if ((this.skipLotRequiredRating > 100 || this.skipLotRequiredRating < 0) || (!this.skipLotRequiredRating)) {
                this.warningMessage = this.getVariMessage('GENERAL_RATING_REQUIRED_WARNING_MESSAGE');
            }
            else if (!this.skipLotUseRating) {
                this.warningMessage = this.getVariMessage('GENERAL_SKIP_LOT_RATING_WARNING_MESSAGE');
            }
            else if (this.skipFrequency <= 0 || !this.skipFrequency) {
                this.warningMessage = this.getVariMessage('GENERAL_SKIP_LOTS_FREQUENCY_WARNING_MESSAGE');
            }
        }
        else */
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
    processError(): void {
        if (this.shouldPreventProcessError) {
            this.shouldPreventProcessError = false;
            return;
        }
        switch (this.errorWindowDirector) {
            case this.getVariMessage('GENERAL_SET_RADIO_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#genTab').trigger('click');
                break;
            case this.getVariMessage('GENERAL_RATING_REQUIRED_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#genTab').trigger('click');
                break;
            case this.getVariMessage('GENERAL_SR_CATEGORY_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#genTab').trigger('click');
                break;
            case this.getVariMessage('RECEIVING_DELIVERY_WEIGHTS_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#recTab').trigger('click');
                break;
            case this.getVariMessage('RECEIVING_QUALITY_WEIGHTS_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#recTab').trigger('click');
                break;
            case this.getVariMessage('NONCONFORMANCE_WEIGHTS_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#ncTab').trigger('click');
                break;
            case this.getVariMessage('BLENDING_RATING_DELIVERY_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#blendTab').trigger('click');
                break;
            case this.getVariMessage('BLENDING_RATING_QUALITY_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#blendTab').trigger('click');
                break;
            case this.getVariMessage('BLENDING_RATING_OVERALL_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#blendTab').trigger('click');
                break;
            case this.getVariMessage('PO_DELIVERY_WEIGHTS_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#pordTab').trigger('click');
                break;
            case this.getVariMessage('QUALITATIVE_WEIGHTS_WARNING_MESSAGE'):
                this.warningMessage = "";
                $('#qualTab').trigger('click');
                break;
        }
    }

    piecesLotsTotal(pieces: number, lots: number): number {
        let total: number = pieces + lots;
        return total;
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
                $log.info('checkForDupplicateCategory: ', data);
                this.dupplicateCategoryResponse = data;
                if (this.dupplicateCategoryResponse.isActiveCategoryExist) {
                    this.warningMessage = this.vari[0][data.message];
                    showModal('#warningMess');
                    this.lastCheckedSupplierCategory = '';
                } else if (this.dupplicateCategoryResponse.isInActiveCategoryExist) {
                    this.dupplicateCategotWarningMessage = this.vari[0][data.message];
                    showModal('#dupplicateCategotyModal');
                    this.srCategoryRevision = lodash.get(this, "dupplicateCategoryResponse.supplierCategory.srCategoryRev", "");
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

    setDefaultValues(): void {
        this.srCertFromSmPn = "S";
        this.calcActiveOrCal = "A";
        this.dormantInactiveMonths = 24;
        this.caPoints = 5;
        this.winOrScaleDel = "Window";
        this.earlyShipDays = 999;
        this.lateShipDays = 3;
        this.useRecDatePromised = "T";
        this.nullDateOntime = "T";
        this.riWeightPieces = 100;
        this.riDelivPieces = 100;
        this.ncWeightPieces = 100;
        this.receivingDeliveryWeight = 70;
        this.poLineDeliveryWeight = 30;
        this.qualitativeAnalysisWeight = 10;
        this.finalNcRatingWeight = 70;
        this.qca = 20;
        this.rriDel = 30;
        this.poLineDeliveryWeightOverall = 10;
        this.qualitativeAnalysisWeightOverall = 5;
        this.finalNcRatingWeightOverall = 45;
        this.rca = 10;
        this.pnValidate = "L";
        this.capabilityValidate = "O";
        this.domain.srCategorySpecificData.supplierCategory.vendorTypeValidate = "O";
        this.commodityValidate = "O";
        this.partStatusEffectiveFrom = "T";
        this.partStatusEffectiveTo = "T";
        this.alertUseRate = "Q01";
        this.gblDlvrPrfmTrgt = 95;
        this.gblQltyPrfmTrgt = 98;
        this.poRateMethod = "Window";
        this.poEarlyShipDays = 999;
        this.poLateShipDays = 3;
        this.usePoDatePromised = "T";
        this.poNullDateOntime = "T";
        this.caStatusRate = "CLS";
        this.parentVNumberValidate = "O";
        this.lockParentVNumberFld = "F";
        ////this.poDelivPieces = 100;
        this.qualitativeTotal(this.qicWeightsData);
    }

    onDefaultContact1Blur(): void {
        this.validateInternalContact("defaultInternalContact1");
    }

    onDefaultContact2Blur(): void {
        this.validateInternalContact("defaultInternalContact2");
    }

    onCarryOverPrevMonthNoActivity(): void {
        if ((this.carryoverForNoActiv == "T") && (this.valueForNoActiv != 0)) {
            this.valueForNoActiv = null;
            this.isSrCategroyUpdated = true;
        }
    }

    onCarryOverPrevMonthNoReceipt(): void {
        if ((this.carryoverForNoRecpt == "T") && (this.valueForNoActiv != 0)) {
            this.valueForNoRecpt = null;
            this.isSrCategroyUpdated = true;
        }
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
                showModal('#warningMess');
            } else {
                let params: NcBaseDTO = {
                    "loginId": this[id]
                };
                this.angularDataService.validateAssignToData(params).subscribe(data =>{
                    $log.info('validateInternalContact', data);
                    if (data.message) {
                        this[id] = "";
                        this.warningMessage = this.vari[0][data.message];
                        showModal('#warningMess');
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
                //// this.usePoDateScheduled = 'T';
                this.usePoDatePromised = 'F';
                this.usePoDateMRP = 'F';
                break;
            case "datePromised":
                this.usePoDateScheduled = 'F';
                //// this.usePoDatePromised = 'T';
                this.usePoDateMRP = 'F';
                break;
            case "dateMRP":
                this.usePoDateScheduled = 'F';
                this.usePoDatePromised = 'F';
                //// this.usePoDateMRP = 'T';
                break;
        }
        this.updateField();
    }

    openListTab(event1: Event): void {
        $log.info("openListTab event:", event1);
        this.uiConfigTabActive = false;
        this.UpdateWarningMessage = "";
        this.isSrCategroyUpdated = (this.isRecScaleUpdating || this.isNcScaleUpdating || this.isPoScaleUpdating || this.isQicWeightsUpdating || this.isCommentsUpdating || this.isAttachmentUpdating) ? true : this.isSrCategroyUpdated;
        $log.info("isSrCategroyUpdated:", this.isSrCategroyUpdated);
        if (this.domain.isCategoryCreating || this.domain.dataEdited || this.isLanguageEdited()) {
            this.showMessageBox('SAVE_DATA_WARNING', MESSAGE_DIALOG_BOX.OK);
            if (event1) {
                event1.preventDefault();
            }
        } else if (this.isSrCategroyUpdated) {
            if (event1) {
                event1.preventDefault();
            }
            this.UpdateWarningMessage = this.getVariMessage('SUPPLIER_CATEGORY_MODIFIED_WARNING_MESSAGE');
            showModal('#SrCatUpdateWarningMess');
        } else {
            this.uiRouter.stateService.go("app.suppliercategory");
            setTimeout(()=> {
                showTab(event1, 'list');
            }, 300);
        }
        this.activateListTab();
    }

    activateListTab(): void {
        if (!this.domain.originalCategoryListGridData) {
            this.domain.originalCategoryListGridData = [];
        }
        this.categoryListGridDataSource.refreshMapSource();
    }

    updateGridRow(): void {
        let dataGrid: dxDataGrid = this.categoryListGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedCategoryRecord], false).then(() => {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedCategoryRecord);
        });
    }

    openHistoryTab(event2: Event): void {
        this.uiConfigTabActive = false;
        let dataGrid: dxDataGrid = this.historyGrid.getGridInstance();
        this.uiRouter.stateService.go("app.suppliercategory");
        setTimeout(()=> {
            dataGrid.refresh();
            showTab(event2, 'history');
        }, 300);
    }

    donotUpdateSrCat(event: Event): void {
        ////$('#lstTab').trigger('click');
        this.setUpdatingFlagsToFalse();
        if (this.goingToState) {
            hideModal('#SrCatUpdateWarningMess');
            this.uiRouter.stateService.go(this.goingToState);
        } else {
            this.srCategorySpecificData = this.domain.srCategorySpecificData;
            this.updateCategoryInfo();
            showTab(event, 'list');
        }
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

    refreshUpdatedGrids(): void {
        if (this.isQicWeightsUpdating) {
            let dataGrid: dxDataGrid = this.qicWeightsGrid.getGridInstance();
            dataGrid.refresh();
        }
    }

    commentUpdated(): void {
        this.isCommentsUpdating = true;
    }

    acceptSkiplotWarning(): void {
       hideModal('#skiplotWarningMess');
        this.uiRouter.stateService.go('app.suppliercategory', {}, { "reload": 'app.suppliercategory' });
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

    openLoginIdFindForm(findFromData: string, selectedTab: string, tabElementId: string): void {
        this.loginIdFindFromData = findFromData;
        this.selectedTab = selectedTab;
        this.tabElementId = tabElementId;

        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
            // unhideBackgroundTab(tabElementId);
            // $('#loginIdQuery').on('hide.bs.modal', () => {
            //     $('#' + this.selectedTab).trigger('click');
            //     $('#loginIdQuery').on('hide.bs.modal', () => {
            //     });
            // });
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData: LoginIdFindFormEvent): void {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this[this.loginIdFindFromData] = selectedRowsData[0].loginId;
            this.updateField();
        }
        $('#' + this.selectedTab).trigger('click');
    }

    setEditorConfig(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance: dxHtmlEditor = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.commentUpdated();
                }
            });
        };
        setHtmlConfigToComponent(this.commentsHtmlEditor, editorConfig);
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

    openClickedTab($event: Event, tabId: string): void {
        switch (tabId) {
            case 'list':
                this.openListTab($event);
                break;
            case 'history':
                this.openHistoryTab($event);
                break;
            case 'uiConfig':
                this.uiConfigTabActive = true;
                $('#generalUiConfig').trigger('click');
                showTab($event, tabId);
                this.uiRouter.stateService.go('app.suppliercategory.suppliercategoryuiconfig.general');
                break;
            default:
                this.uiConfigTabActive = false;
                this.uiRouter.stateService.go("app.suppliercategory");
                setTimeout(()=> {
                    showTab($event, tabId);
                }, 300);
                break;
        }
    }

    goingToUiConfigStates(): boolean {
        return (this.goingToState.includes('app.suppliercategory.suppliercategoryuiconfig.general')
            || this.goingToState.includes('app.suppliercategory.suppliercategoryuiconfig.address')
            || this.goingToState.includes('app.suppliercategory.suppliercategoryuiconfig.reportsetup')
            || this.goingToState.includes('app.suppliercategory.suppliercategoryuiconfig.surveyresult')
            || this.goingToState.includes('app.suppliercategory.suppliercategoryuiconfig.currentrating'));
    }

    goingToSelfState(): boolean {
        return this.goingToState.includes('app.suppliercategory');
    }

    clearGridSelection(): void {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedCategoryRecord = null;
        let dataGrid: dxDataGrid = this.categoryListGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged(): void {
        this.domain.currentRecordIndex = this.domain.categoryListGridData.indexOf(this.domain.currentSelectedCategoryRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.categoryListGridData.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedCategoryRecord = this.domain.categoryListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService.edited;
    }

    isSrSetupReadOnly(): boolean {
        return this.domain.srCategorySpecificData &&
        this.domain.srCategorySpecificData.supplierCategory &&
        this.domain.srCategorySpecificData.supplierCategory.businessUnit != this.userData.businessUnit;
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

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                this.goingToState = transitionInfo.goingToState;
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
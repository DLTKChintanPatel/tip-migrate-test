import { AfterViewInit, Component, OnDestroy, OnInit, ViewChildren, QueryList, ChangeDetectionStrategy, viewChild, viewChildren, effect, signal } from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import lodash from "lodash";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiElement, TipQaUiElementId } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierListResultDTOExt, SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { SmGeneralService } from "./smGeneral.svc";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { SubtierSupplierResponseDTO } from "src/sm_client/app/common/dataservice/dto/subtierSupplierResponseDTO.model";
import { SupplierTypeListingResponseDTO } from "src/sm_client/app/common/dataservice/dto/supplierTypeListingResponseDTO.model";
import { SrQICRanksPreviewRequestDTO } from "src/sm_client/app/common/dataservice/dto/srQICRanksPreviewRequestDTO.model";
import { GVendorResultDTO } from "src/sm_client/app/common/dataservice/dto/gVendorResultDTO.model";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { SrQICRanksPreviewDTO } from "src/sm_client/app/common/dataservice/dto/srQICRanksPreviewDTO.model";
import { SrSetup } from "src/sm_client/app/common/dataservice/domain/srSetup.model";
import { SmCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/smCreateOrUpdateRequestDTO.model";
import { CustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/customElementDataDTO.model";
import { CodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import { SupplierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { GVendorRequestDTO } from "src/sm_client/app/common/dataservice/dto/gVendorRequestDTO.model";
import { SrQicRanks } from "src/sm_client/app/common/dataservice/domain/srQicRanks.model";
import { SupplierCategoryDomain } from "../../supplierCategory/supplierCategory.domain";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { TipValidationTypeInfoComponent } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";

@Component({
    selector: 'sm-general',
    templateUrl: './smGeneral.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipUiSortableComponent,
        TipZoomMemoFormComponent,
        GridComponent,
        TipAdminUiDrawerComponent,
        SupplierFindFormComponent,
        DataSegmentFindFormComponent,
        TipInfoDrilldownComponent,
        TipQaUiSignalComponent,
        TipValidationTypeInfoComponent
    ]
})
export class SmGeneralComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smGeneralData: SupplierListResultDTOExt;
    criticalView = signal<TipQaUiElement[]>([]);
    standardView = signal<TipQaUiElement[]>([]);
    quantityView = signal<TipQaUiElement[]>([]);
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsQuantityView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    sortableOptionsSMDrawer: TipUiSortableOptions;
    commentsAttachSettings: TipAttachmentSettings;
    standardTextAttachSettings: TipAttachmentSettings;
    orignalSmRecord: GVendorResultDTO;
    smQAContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smQAGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smQAGridConfig: TipGridConfig<SrQicRanks>;
    smQAGridHelper: GridHelper;
    previewQicData: SrQICRanksPreviewDTO;
    previewQicList: SrQICRanksPreviewDTO[];
    previewQicIndex: number;
    previewTotalScore: number;
    previewTotalWeight: number;
    userCanEdit: boolean;
    isSmGeneralViewOnly: boolean;
    receiving: boolean;
    updating: boolean;
    tempCurrSiteCode: string;
    stateName: string;
    smLineItem: any;
    smRecord: any;
    assetManagementArray: TipQaUiElement[] = [];
    adminUiDrawer = viewChild.required<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
    private populateCodesPromise: Promise<void>;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownViewChild = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormViewChild = viewChild<SupplierFindFormComponent>(SupplierFindFormComponent);
    dataSegmentFindFormViewChild = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);

    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public notificationService: NotificationService, public supplierCategoryDomain: SupplierCategoryDomain, public supplierMasterService: SupplierMasterService, public smGeneralService: SmGeneralService, router: Router) {
        super('smGeneral', domain, tipSharedService, notificationService, supplierMasterService, router);

        // Effects for LazyLoadedChildHelper initialization
        effect(() => {
            const element = this.infoDrillDownViewChild();
            if (element) {
                this.infoDrillDown.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.supplierFindFormViewChild();
            if (element) {
                this.supplierFindForm.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.dataSegmentFindFormViewChild();
            if (element) {
                this.dataSegmentFindForm.componentSetter(element);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.navigationService.getCurrentState().name;
        this.isFromSupplierCategoryUIConfig.set(false);

        if (this.stateName.includes('suppliercategoryuiconfig')) {
            this.isFromSupplierCategoryUIConfig.set(true);
            this.supplierCategoryDomain.isFromSuppplierUiConfig = true;
            this.domain.clear();
            this.smRecord = null;
            this.domain.setSupplierReadOnly(true);
            this.setScreenViewOnly();
            this.initAttachmentBars();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.setLanguageFromUiConfiguration();
        }

        if (!this.domain.accessMap.tsGeneralInfo7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.lang().NOT_AUTHORIZED;
            this.navigate(['/error'], { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsGeneralInfo7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }

        if (this.domain.supplierSelected && !this.domain.isCreating) {
            this.isSmGeneralViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || this.isFromSupplierCategoryUIConfig());
            this.loadGVendor();
        }

        this.smLineItem = {};
        this.previewQicIndex = 0;
        this.previewQicData = {};
        this.previewQicList = [];
        this.activate();
        this.populateCodesPromise = this.populateCodes();

        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            this.loadGVendor();
            this.loadSMGeneralData();
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmGeneralViewOnly = !this.userCanEdit;
                if (this.isSmGeneralViewOnly) {
                    this.setScreenViewOnly();
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.stateName);
                }
            }
            this.refreshDataSource.update(v => v + 1);
        });

        this.subscribeToEventQueueService(this.domain, "SITE_CODE_CHANGED", () => {
            this.loadGVendor();
            this.loadSMGeneralData();
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmGeneralViewOnly = !this.userCanEdit;
                if (this.isSmGeneralViewOnly) {
                    this.setScreenViewOnly();
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.stateName);
                }
            }
            this.refreshDataSource.update(v => v + 1);
        });

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "SR_CATEGORY_UI_CONFIG_LOADED", (event) => {
            let categoryInfo = event.payload;
            if (categoryInfo) {
                this.getSrSetupAndSaveConfiguration(categoryInfo);
            } else {
                this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
                this.loadUILayout();
                this.refreshDataSource.update(v => v + 1);
            }
        });

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "CANCEL_SR_CATEGORY_UI_CONFIG_CHANGES", () => {
            this.domain.clear();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.loadUILayout();
            this.refreshDataSource.update(v => v + 1);
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_SAVE", () => {
            this.saveDataForGeneral();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_CANCEL", () => {
            this.cancelClick();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_CREATE", () => {
            this.clickAdd();
        });

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin) {
            this.adminUiDrawer().handleAdminUIPaneOpenClose("SMGeneralParentId", false);
        }
        this.initUISortingOptions();
        if (this.domain.isCreating) {
            this.clickAdd();
        } else {
            this.populateCodesPromise.then(() => {
                const subtierType = this.smGeneralData.smResults?.subtierType;
                this.loadSMGeneralData();
                this.subtierTypeTransform(subtierType);
            });
        }
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "supplierCategoryDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly(): void {
        this.isSmGeneralViewOnly = true;
        let combinedArrayOfAllSection: TipQaUiElement[][] = [ this.criticalView(), this.quantityView(), this.standardView(), this.adminDrawerView() ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
    }

    activate(): void {
        super.activate();
        this.smRecord = {};
        this.smGeneralData = this.domain.getDomainData();
    }

    populateCodes(): Promise<void> {
        this.smLineItem.abc = [];
        this.smLineItem.abc.push("Primary");
        this.smLineItem.abc.push("Sub-tier");
        this.smLineItem.abc.push("Both");

        this.smLineItem.src = [];
        const srCategoryPromise = this.getSRCategoryList().then(data => {
            if (data.srCategoryList) {
                this.smLineItem.src = data.srCategoryList.map(item => item.srCategory).sort();
            }
        });

        this.smLineItem.stList = [];
        const supplierTypePromise = this.getSupplierTypeList().then(data => {
            this.smLineItem.stList = data.srVendorTypeList;
            this.smLineItem.smSupplierType = [];
            for (let item of this.smLineItem.stList) {
                this.smLineItem.smSupplierType.push(item.vendorType);
            }
            this.smLineItem.smSupplierType.sort();
        });
        return Promise.all([srCategoryPromise, supplierTypePromise]).then(() => {});
    }

        /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
        this.sortableOptionsSMDrawer = this.getSortableOptionsProperties("adminDrawerView")
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties("criticalView")
        this.sortableOptionsQuantityView = this.getSortableOptionsProperties("quantityView");
        this.sortableOptionsStandardView = this.getSortableOptionsProperties("standardView");

        if (this.userData.isWebAdmin == false
            || this.isFromSupplierCategoryUIConfig() == false
            || (this.supplierCategoryDomain && this.supplierCategoryDomain.isSrSetupReadOnly)) {
            this.sortableOptionsSMDrawer = {
                "disabled": true};
            this.sortableOptionsCriticalView = {
                "disabled": true};
            this.sortableOptionsQuantityView = {
                "disabled": true};
            this.sortableOptionsStandardView = {
                "disabled": true};
        }
    }

    getSortableOptionsProperties(viewName: string): TipUiSortableOptions {
        return {
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this[viewName]().map((i) => {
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
                    this.updateSMGeneral();
                }
                this.updating = false;
            }
        };
    }

    updateSMGeneral(): void {
        if(this.isFromSupplierCategoryUIConfig()) {
            console.log('updateSMGeneral');
            this.updateCustomElementValidations();
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.vendorTypeValidate = this.lookUpUIElementById.get('vtype').validationType;
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.parentVNumberValidate = this.lookUpUIElementById.get('parentSupplierID').validationType;
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.lockParentVNumberFld = this.lookUpUIElementById.get('parentSupplierID').isLocked ? 'T' : 'F';
            this.removeSrCategoryFromAdminDrawerView();
            let criticalView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
            let quantityView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.quantityView(), true);
            let standardView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.standardView(), true);
            let adminDrawerView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);

            let uiLayout: Record<string, TipQaUiElement[]> = {
                "criticalView":    criticalView,
                "quantityView":    quantityView,
                "standardView":    standardView,
                "adminDrawerView": adminDrawerView
            };
            let uiLayoutString: string = JSON.stringify(uiLayout);
            this.supplierCategoryDomain.generalUILayout = uiLayoutString;
            this.supplierCategoryDomain.generalUILayoutChanged = true;
            this.supplierCategoryDomain.dataModified();
            this.supplierCategoryDomain.setOriginalSrCategorySpecificData(this.supplierCategoryDomain.srCategorySpecificData);
        }
    }

    removeSrCategoryFromAdminDrawerView(): void {
        let srCategoryElement: TipQaUiElement = this.adminDrawerView().find(item => item.id === 'srCategory');
        let index: number = this.adminDrawerView().indexOf(srCategoryElement);
        if (!isNullOrEmpty(srCategoryElement) && index > -1) {
            this.adminDrawerView.update(arr => { const copy = [...arr]; copy.splice(index, 1); return copy; });
            this.criticalView.update(arr => [...arr, srCategoryElement]);
        }
    }

    initAttachmentBars(): void {
        this.commentsAttachSettings = {
            "isViewOnly":          this.isFromSupplierCategoryUIConfig(),
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.standardTextAttachSettings = {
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
        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.standardTextAttachSettings);
    }

    assingViewDataSources(criticalView: TipQaUiElement[], quantityView: TipQaUiElement[], standardView: TipQaUiElement[], adminDrawerView: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(standardView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(quantityView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView);
    }

    defaultUiFields(): void {
        this.standardView.set([

        ]);
        this.adminDrawerView.set([

        ]);
        this.criticalView.set([
            {
                "id":             "supplier",
                "elementType":    "input",
                "displayLabelID": "SM_SUPPLIER",
                "isVisible":      true,
                "isReadOnly":     this.domain.isCreating ? false : true,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSource":     this.smRecord,
                "bindValue":      "supplier",
                "ngChangeEvent":  this.dataModified.bind(this),
                "helpdoc_key":    "SUPPLIER",
                "maxlength":      30
            },
            {
                "id":                  "parentSupplierID",
                "elementType":         "mixedcasesearchableinput",
                "displayLabelID":      "SM_PARENT_SUPPLIER_ID",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          this.smRecord,
                "bindValue":           "parentSupplierID",
                "ngChangeEvent":       this.dataModified.bind(this),
                "ngClickEvent":        this.openSupplierFindFormForParentSupplier.bind(this),
                "isLockIconVisible":   this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin,
                "isLookupIconVisible": this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin,
                "isNullIconVisible":   this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin,
                "isDrilldown":         true,
                "drilldownClickEvent": this.supplierDrillDownOpen.bind(this),
                "helpdoc_key":         "PARENT_SUPPLIER_ID"
            },
            {
                "id":             "poYearToDate",
                "elementType":    "number",
                "displayLabelID": "SM_PO_YEAR_TO_DATE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.smRecord,
                "bindValue":      "poYearToDate",
                "ngChangeEvent":  this.dataModified.bind(this),
                "helpdoc_key":    "PO_YEAR_TO_DATE",
                "integerLen":     11,
                "floatLen":       4
            },
            {
                "id":             "supplierName",
                "elementType":    "mixedcaseinput",
                "displayLabelID": "SM_SUPPLIER_NAME",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.smRecord,
                "bindValue":      "supplierName",
                "ngChangeEvent":  this.dataModified.bind(this),
                "helpdoc_key":    "SUPPLIER_NAME",
                "maxlength":      80
            },
            {
                "id":                "subtierType",
                "elementType":       "dropdown",
                "displayLabelID":    "SM_SUBTIER_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":        this.smLineItem,
                "bindValue":         "subtierType",
                "dropdownselection": "abc",
                "ngChangeEvent":     this.onSubtierTypeChange.bind(this),
                "helpdoc_key":       "SUB_TIER_TYPE"
            },
            {
                "id":             "paymentYearToDate",
                "elementType":    "number",
                "displayLabelID": "SM_PAYMENT_YEAR_TO_DATE",
                "isVisible":       true,
                "isReadOnly":      false,
                "isRequired":      false,
                "drawRedBorder":   false,
                "dataSource":      this.smRecord,
                "bindValue":       "paymentYearToDate",
                "ngChangeEvent":   this.dataModified.bind(this),
                "helpdoc_key":     "PAYMENT_YEAR_TO_DATE",
                "integerLen":      11,
                "floatLen":        4
            },
            {
                "id":                "srCategory",
                "elementType":       "dropdown",
                "displayLabelID":    "SM_SR_CATEGORY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":        this.smLineItem,
                "bindValue":         "srCategory",
                "dropdownselection": "src",
                "ngChangeEvent":     this.onSrCategoryChange.bind(this),
                "helpdoc_key":       "SR_CATEGORY"
            },
            {
                "id":             "appliesToFracas",
                "elementType":    "checkbox",
                "displayLabelID": "SM_APPLIES_TO_FRACAS",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.smRecord,
                "bindValue":      "appliesToFracas",
                "ngChangeEvent":  this.dataModified.bind(this),
                "helpdoc_key":    "APPLIES_TO_FRACAS"
            },
            {
                "id":             "previousYearPOTotal",
                "elementType":    "number",
                "displayLabelID": "SM_PREVIOUS_YEAR_PO_TOTAL",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.smRecord,
                "bindValue":      "previousYearPOTotal",
                "ngChangeEvent":  this.dataModified.bind(this),
                "helpdoc_key":    "PREVIOUS_YEAR_PO_TOTAL"
            },
            {
                "id":                      "vtype",
                "elementType":             "dropdown",
                "displayLabelID":          "SM_SUPPLIER_TYPE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.smLineItem,
                "bindValue":               "vtype",
                "dropdownselection":       "smSupplierType",
                "ngChangeEvent":           this.onSupplierTypeChange.bind(this),
                "isLookupIconVisible":     (this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin),
                "isNullIconVisible":       (this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin),
                "isValidationIconVisible": (this.isFromSupplierCategoryUIConfig() && this.userData.isWebAdmin),
                "helpdoc_key":             "SUPPLIER_TYPE"
            },
        
            {
                "id": "assetManagement",
                "elementType": "checkboxgroup",
                "displayLabelID": "ASSET_MANAGEMENT",
                "isVisible": true,
                "dataSource": this.smRecord,
               "checkBoxGroupOptions": this.assetManagementArray},
            {
                "id":             "mrp_Status",
                "elementType":    "input",
                "displayLabelID": "SM_MRP_STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.smRecord,
                "bindValue":      "mrp_Status",
                "helpdoc_key":    "MRP_STATUS"
            },
            {
                "id":             "supplierStatus",
                "elementType":    "input",
                "displayLabelID": "SM_SUPPLIER_STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.smRecord,
                "bindValue":      "supplierStatus"},
            {
                "id":             "hostLastImportDate",
                "elementType":    "date",
                "displayLabelID": "HOST_LAST_IMPORT_DATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.smRecord,
                "bindValue":      "hostLastImportDate",
                "helpdoc_key":    "DATE_LAST_LOGGED_IN "
            }
    ]);
        this.quantityView.set([
            {
                "id":             "lastReceipt",
                "elementType":    "date",
                "displayLabelID": "SM_LAST_RECEIPT",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.smRecord,
                "bindValue":      "lastReceipt",
                "helpdoc_key":    "LAST_RECEIPT"
            },
            {
                "id":             "dateLastLogin",
                "elementType":    "date",
                "displayLabelID": "SM_DATE_SUPPLIER_LAST_LOGGED_IN",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.smRecord,
                "bindValue":      "dateLastLogin",
                "helpdoc_key":    "DATE_LAST_LOGGED_IN "
            },
            {
                "id":                  "comments",
                "elementType":         "attachmentbarWithTextarea",
                "displayLabelID":      "SM_COMMENTS",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          this.smRecord,
                "dataSourceName":      "smRecord",
                "bindValue":           "comments",
                "width":               "col-xs-12 col-sm-12 col-md-12",
                "attachmentSettings":  this.commentsAttachSettings,
                "attachmentSaveEvent": this.saveCommentsAttachments.bind(this),
                "ngChangeEvent":       this.updateCommentsText.bind(this),
                "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
                "helpdoc_key":         "COMMENTS_GLOBAL"
            }
        ]);
        if (this.isFromSupplierCategoryUIConfig() && this.supplierCategoryDomain) {
            [ ...this.criticalView(),
                ...this.standardView(),
                ...this.quantityView()
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.supplierCategoryDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    getAssetManagementArray(): TipQaUiElement[] {
        return [
            {
                "id": "calibrationSupplier",
                "displayLabelID":'CALIBRATION_SUPPLIER',
                "bindValue": 'calibrationSupplier',
                "drawRedBorder": false,
                "isReadOnly": this.isFromSupplierCategoryUIConfig(),
                "ngChangeEvent": this.changeCalibrationSupplier.bind(this)},
            {
                "id": "suppressEscalationEmail",
                "displayLabelID":'SUPPRESS_ESCALATION_EMAIL',
                "bindValue": 'suppressEscalationEmail',
                "isReadOnly": this.isFromSupplierCategoryUIConfig(),
                "drawRedBorder": false,
                "ngChangeEvent": this.dataModified.bind(this)},
            {
                "id": "supplierLimitedToToolManufacturing",
                "displayLabelID":'ASSET_MANUFACTURER',
                "bindValue": 'supplierLimitedToToolManufacturing',
                "drawRedBorder": false,
                "isReadOnly": this.isFromSupplierCategoryUIConfig(),
                "ngChangeEvent": this.dataModified.bind(this)}
    ];
    }

    loadSMGeneralData(): void {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen(): void {
        this.smRecord = this.smGeneralData.smResults ? this.smGeneralData.smResults : this.smRecord;
        if (this.smGeneralData.smResults) {
            this.smRecord.isSmUpdating = "T";
            this.smRecord.isSmCreating = "F";
        } else {
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
        }
        this.smRecord.isCommentsRevised = "F";
        this.smRecord.siteCode = this.domain.getCurrentSiteCode();
        this.tempCurrSiteCode = this.smRecord.siteCode;
        this.smLineItem.smResults = this.smRecord;
        this.formatDate();
        this.loadUILayout();
    }

    fieldsToBeWipedOut(currentView: TipQaUiElement[], newUiLayoutObj: Record<string, TipQaUiElement[]>): void {
        currentView.forEach(item => {
            let inCritView: TipQaUiElement = newUiLayoutObj.criticalView.find(ele => ele.id == item.id);
            let inStadView: TipQaUiElement = newUiLayoutObj.standardView.find(ele => ele.id == item.id);
            let inQtyView: TipQaUiElement = newUiLayoutObj.quantityView.find(ele => ele.id == item.id);
            if (isNullOrEmpty(inCritView) && isNullOrEmpty(inStadView) && isNullOrEmpty(inQtyView)) {
                if (this.lookUpUIElementById.get(item.id).isCustomElement === true) {
                    this.customElementData[item.id] = null;
                } else {
                    this.smRecord[item.bindValue] = null;
                }
            }
        });
    }

    getNewUILayout(params: LoadLayoutRequestDTO): Promise<void> {
        return super.loadUILayout(params).then(result => {
            if (result && lodash.isString(result.layoutObject)) {
                let newUiLayoutObj: Record<string, TipQaUiElement[]> = JSON.parse(result.layoutObject);
                this.fieldsToBeWipedOut(this.criticalView(), newUiLayoutObj);
                this.fieldsToBeWipedOut(this.standardView(), newUiLayoutObj);
                this.fieldsToBeWipedOut(this.quantityView(), newUiLayoutObj);
            }
        });
    }

    wipeOutDataOfHiddenFields(data: SrSetup): Promise<void> {
        let params: LoadLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   'smGeneral',
            "typeCode":     data.srCategory,
            "typeRev":      data.srCategoryRev,
            "businessUnit": this.userData.businessUnit
        };
        return this.getNewUILayout(params);
    }

    changeCalibrationSupplier() {
        if (this.smRecord?.calibrationSupplier !== 'T') {
            this.smRecord.suppressEscalationEmail = 'F';
        }
        if (this.lookUpUIElementById) {
            this.enableDisableField();
        }
        this.dataModified();
    }

    saveDataForGeneral(): void {
        if (this.domain.isCreating || (this.domain.srSetup.srCategory == this.smLineItem.srCategory)) {
            this.saveData();
            return;
        }

        this.showMessageBox('DO_YOU_WISH_TO_WIPE_OUT_THE_DATA_OR_KEEP_THE_DATA_STORED_FOR_SUPPLIER_CATEGORY', MESSAGE_DIALOG_BOX.WIPEKEEPCANCEL).then(res => {
            if (res == MESSAGE_DIALOG_BOX.CANCEL) {
                this.cancelClick();
                this.domain.dataEdited = false;
                this.domain.isCreating = false;
            } else if (res == MESSAGE_DIALOG_BOX.WIPE) {
                let params: any = {
                    "srCategory":   this.smLineItem.srCategory,
                    "businessUnit": this.smRecord.businessUnit
                };
                this.getSrSetupRecord(params).then(data => {
                    this.wipeOutDataOfHiddenFields(data).then(() => {
                        this.saveData();
                    });
                });
            } else {
                this.saveData();
            }
        });
    }

    saveData(acceptWarning?: boolean): void {
        if (this.validateRequiredField()) {
            if (this.validateSubtierType()) {
                this.smRecord.supplierType = this.smLineItem.supplierType;
                this.smRecord.srCategory = this.smLineItem.srCategory ;
                this.formatDate();
                this.generalTransform();
                let smRecordParms: SmCreateOrUpdateRequestDTO = {
                    "srCategory":               this.smRecord.srCategory,
                    "vnumber":                  this.smRecord.vnumber,
                    "vname":                    this.smRecord.vname,
                    "vstatus":                  this.smRecord.vstatus,
                    "mrp_Status":               this.smRecord.mrp_Status,
                    "parentVNumber":            this.smRecord.parentVNumber,
                    "poYrToDateAmt":            this.smRecord.poYrToDateAmt,
                    "prevsYrPoTotalAmt":        this.smRecord.prevsYrPoTotalAmt,
                    "subtierType":              this.smRecord.subtierType,
                    "appliesToFracas":          this.smRecord.appliesToFracas,
                    "toolMfgOnly":              this.smRecord.toolMfgOnly,
                    "suppressEscalationEmail":  this.smRecord.suppressEscalationEmail,
                    "calibrationSupplier":      this.smRecord.calibrationSupplier,
                    "isSmUpdating":             this.domain.isCreating ? "F" : "T",
                    "isSmCreating":             this.domain.isCreating ? "T" : "F",
                    "isCommentsRevised":        this.smRecord.isCommentsRevised,
                    "supplierMtsn":             this.smRecord.supplierMtsn ? this.smRecord.supplierMtsn : 0,
                    "attachmentGrp":            this.smRecord.attachmentGrp ? this.smRecord.attachmentGrp : 0,
                    "vtype":                    this.smRecord.vtype,
                    "pymntYrToDateAmt":         this.smRecord.paymentYearToDate,
                    "businessUnit":             this.smRecord.businessUnit,
                    "fromHost":                 this.smRecord.fromHost,
                    "rstatus":                  this.smRecord.rStatus,
                    "supplierStatus":           this.smRecord.supplierStatus,
                    "comments":                 this.smRecord.comments,
                    "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false,
                    "defaultSiteCode":          this.userData.businessUnitObj.defaultSiteCode,
                    "acceptWarning":            acceptWarning
                };

                if (this.orignalSmRecord) {
                    smRecordParms.vpercentGoal = this.orignalSmRecord.vpercentGoal;
                    smRecordParms.vnumberGoal = this.orignalSmRecord.vnumberGoal;
                }

                if (this.domain.isCreating) {
                    smRecordParms.vstatus = 'U';
                    smRecordParms.rstatus = 'A';
                    smRecordParms.businessUnit = this.userData.businessUnit;
                    smRecordParms.attachmentGrp = this.smRecord.attachmentGrp;
                    smRecordParms.supplierStatus = this.smRecord.supplierStatus;
                    smRecordParms.fromHost = this.smRecord.fromHost;
                    this.domain.setCurrentSiteCode('');
                }
                this.smGeneralService.saveSmGeneral(smRecordParms).subscribe(data => {
                    if (data.message) {
                        if (data.validationFailed) {
                            this.handleValidationErrors(data.message);
                        } else {
                            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        this.updateDmWhereUsedList();
                        if (data.defualtSiteCreated) {
                            this.domain.setCurrentSiteCode(this.userData.businessUnitObj.defaultSiteCode);
                            this.smRecord.siteCode = this.userData.businessUnitObj.defaultSiteCode;
                        }
                        if (this.domain.isCreating) {
							this.domain.isGridUninitializedAfterRecordCreation = true;
                        }
                        this.domain.setCurrentSupplier(this.smRecord);
                        this.loadGVendor();
                        this.formatDate();
                        this.eraseRedBorders();
                        this.setHeaderInfo(this.smRecord);
                        this.domain.dataEdited = false;
                        this.domain.isCreating = false;
                        this.domain.setSupplierSelected(true);
                        this.domain.setSupplierReadOnly(false);
                        let dataSegmentsToSave: CustomElementDataDTO[] = this.createCustomElementDataDto();
                        if (dataSegmentsToSave && dataSegmentsToSave.length > 0) {
                            this.saveCustomElementsData(this.smRecord, true).then(() => {
                                this.stepsToPerformAfterCustomDataHandled();
                            });
                        } else {
                            this.stepsToPerformAfterCustomDataHandled();
                        }
                    }
                    this.refreshDataSource.update(v => v + 1);
                });
            } else {
                this.warningMessage = this.lang().SUPPLIER_NUMBER + " " + this.smRecord.supplier + " " + this.lang().SUPPLIER_SUBTIER_TYPE_WARNING;
                this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.drawRedBorders();
        }
    }

    stepsToPerformAfterCustomDataHandled(): void {
        this.tempCurrSiteCode = this.domain.getCurrentSiteCode();
        this.assingViewDataSources(this.criticalView(), this.quantityView(), this.standardView(), this.adminDrawerView());
        this.getSrSetupRecord(this.smRecord).then(data => {
            this.domain.setSrSetup(data);
            this.loadUILayout();
        });
    }

    handleValidationErrors(message: string): Record<string, string> {
        let errorAndWarningMessageObj: Record<string, string> = super.handleValidationErrors(message);
        let errorMessage: string = errorAndWarningMessageObj['errorMessage'];
        let warningMessage: string = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
        return errorAndWarningMessageObj;
    }

    validateSubtierType(): boolean {
        let response: boolean = true;
        if (this.smRecord.isSupplierSubtier && (this.orignalSmRecord.subtierType == "B" || this.orignalSmRecord.subtierType == "S")) {
            if ((this.orignalSmRecord.subtierType != this.smRecord.subtierType) && this.smRecord.subtierType == "P") {
                response = false;
            }
        }
        return response;
     }

    /**Validate required fields */
    validateRequiredField(): boolean {
        let isValid: boolean = true;

        this.criticalView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        this.quantityView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        this.standardView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        if (!isValid) {
            this.showMessageBox('ENTER_REQUIRED_FIELDS', MESSAGE_DIALOG_BOX.OK);
        }

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders(): void {
        if (this.lookUpUIElementById.get("supplier").isRequired && !this.smRecord.smSupplier) {
            this.lookUpUIElementById.get("supplier").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("supplier").drawRedBorder = false;
        }
        if (this.lookUpUIElementById.get("subtierType").isRequired && !this.smRecord.subtierType) {
            this.lookUpUIElementById.get("subtierType").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("subtierType").drawRedBorder = false;
        }
        if (this.lookUpUIElementById.get("srCategory").isRequired && !this.smRecord.srCategory) {
            this.lookUpUIElementById.get("srCategory").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("srCategory").drawRedBorder = false;
        }
    }

    /**Draw red borders around required fields. */
    eraseRedBorders(): void {
        this.lookUpUIElementById.get("supplier").drawRedBorder = false;
    }

    /**Draw red asterisk after field label */
    drawAsterisks(): void {
        this.lookUpUIElementById.get("supplier").isRequired = true;
        this.lookUpUIElementById.get("subtierType").isRequired = true;
        this.lookUpUIElementById.get("srCategory").isRequired = true;
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(): void {
        this.smLineItem.supplierType = this.smRecord.supplierType;
        this.smLineItem.srCategory = this.smRecord.srCategory;
        if (this.smLineItem.subtierType == 'Primary') {
            this.smRecord.subtierType = 'P';
        } else if (this.smLineItem.subtierType == 'Both') {
            this.smRecord.subtierType = 'B';
        } else if (this.smLineItem.subtierType == 'Sub-tier') {
            this.smRecord.subtierType = 'S';
        } else {
            this.smRecord.subtierType = '';
        }
    }

    populateCheckboxGroupViewArray() {
        this.assetManagementArray = this.getAssetManagementArray();
        if (this.isFromSupplierCategoryUIConfig() && this.supplierCategoryDomain) {
            this.assetManagementArray.forEach(element => {
                if(element) {
                    element.localizationService = this.supplierCategoryDomain.localizationService;
                    element.labelEditEnabled = this.userData.isWebAdmin;
                }
            });
        }
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(): Promise<any> {
       this.populateCheckboxGroupViewArray();
        let srCategory: string = this.isFromSupplierCategoryUIConfig() ?
            lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory') : this.domain.srSetup.srCategory;
        let typeRev: number = this.isFromSupplierCategoryUIConfig() ?
            lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev') : this.domain.srSetup.srCategoryRev;
        if (this.supplierCategoryDomain && this.supplierCategoryDomain.isCategoryCreating) {
            srCategory = "";
            typeRev = 0;
        }

        this.defaultUiFields();
        return this.loadCustomElements().then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   'smGeneral',
                "typeCode":     srCategory,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            return super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj: Record<string, TipQaUiElement[]> = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        let allSavedElements: Map<string|number, TipQaUiElement> = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements: Map<string|number, TipQaUiElement> = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.quantityView(), this.standardView(), this.adminDrawerView() ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.quantityView) {
                            this.quantityView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.standardView, this.standardView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
                        }
                    }
                } else {
                    this.defaultUiFields();
                    // TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName + " type:" + srCategory);
                    if (result && result.message) {
                        // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assingViewDataSources(this.criticalView(), this.quantityView(), this.standardView(), this.adminDrawerView());
                let combinedArrayOfAllSection: TipQaUiElement[][] = [ this.criticalView(), this.quantityView(), this.standardView(), this.adminDrawerView() ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.enableDisableField();
                if (this.smRecord) {
                    if ((this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW')) {
                        this.setScreenViewOnly();
                    }
                }
                this.drawAsterisks();
                this.applyMenuItemAccess();
                if (this.isSmGeneralViewOnly) {
                    this.setScreenViewOnly();
                }
                $('#comments').attr('contenteditable', !(this.lookUpUIElementById.get("comments").isReadOnly) == true ? "true": "false");
                if (this.isFromSupplierCategoryUIConfig()) {
                    this.uiConfigSetup();
                }
                this.loadCustomElementsData(this.smRecord, true);
                this.updateViews();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                this.refreshDataSource.update(v => v + 1);
            });
        });
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
            For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /** Disable and enable field based on SM type */
    enableDisableField(): void {
        let smType: any = this.domain.srSetup;
        if (smType) {
            this.setElementState("parentSupplierID", smType.lockParentVNumberFld, smType.parentVNumberValidate, "F");
            this.setElementState("srCategory", this.domain.isCreating? "T" : "F", "O", "F");
            this.setElementState("vtype", "F", smType.vendorTypeValidate, "F");
        }

        this.setElementState("suppressEscalationEmail", this.smRecord?.calibrationSupplier === 'T'? "F" : "T", "O", "F");
    }

    /** Set element state based on SM type */
    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string): void {
        if (readOnlyValue == 'T' || this.isSmGeneralViewOnly) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
            if(this.lookUpUIElementById.get(element).attachmentSettings){
                this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly = true;
            }
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = false;
            if(this.lookUpUIElementById.get(element).attachmentSettings){
                this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly = false;
            }
        }
        
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V";

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView().length; i++) {
                let hiddenElement = this.adminDrawerView()[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById.get(element).isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = uiLayoutUtils.getClonedElementWithoutComponents(this.lookUpUIElementById.get(element));
                this.lookUpUIElementById.delete(element)
                elmentToMove.isVisible = true;
                elmentToMove.isValidationIconDisabled = true;
                this.criticalView.set(this.criticalView().filter((el) => {
                    return el.id != element;
                }));
                this.standardView.set(this.standardView().filter((el) => {
                    return el.id != element;
                }));
                this.quantityView.set(this.quantityView().filter((el) => {
                    return el.id != element;
                }));
                this.adminDrawerView.update(arr => [...arr, elmentToMove]);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    getSrSetupAndSaveConfiguration(categoryInfo: any): void {
        this.getSrSetupRecord(categoryInfo).then(data => {
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory = data;
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.saveConfiguration();
        });
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        this.updateRecordsToElementsRelation();
        let srCategory: string = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory');
        let typeRev: number = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev');

        let criticalView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let quantityView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.quantityView(), true);
        let standardView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.standardView(), true);
        let adminDrawerView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);

        let uiLayout: Record<string, TipQaUiElement[]> = { "criticalView": criticalView, "quantityView": quantityView, "standardView": standardView, "adminDrawerView": adminDrawerView };
        let uiLayoutString: string = JSON.stringify(uiLayout);  // Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     srCategory,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage: string = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                this.showMessageBox(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection: TipQaUiElement[][] = [ this.criticalView(), this.quantityView(), this.standardView(), this.adminDrawerView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.criticalView(), this.quantityView(), this.standardView(), this.adminDrawerView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSMGeneral.bind(this));
    }

    setTypeCodes(): void {
        if (this.lookUpUIElementById) {
            this.lookUpUIElementById.get("vtype").validationType = this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.vendorTypeValidate;
            this.lookUpUIElementById.get("parentSupplierID").validationType = this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.parentVNumberValidate;
            this.lookUpUIElementById.get("parentSupplierID").isLocked = this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.lockParentVNumberFld == 'T' ? true : false;
        }
    }

    getSupplierTypeList(): Promise<SupplierTypeListingResponseDTO> {
        let request: CodeRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        let res: Promise<SupplierTypeListingResponseDTO> = firstValueFrom(this.smGeneralService.getSupplierType(request)).then(result => result);
        return res;
     }

    getSupplierSubtiers(): Promise<SubtierSupplierResponseDTO> {
        let request: SupplierListRequestDTO = {
            "siteCode":       this.smRecord.siteCode,
            "supplierNumber": this.smRecord.supplier,
            "businessUnit":   this.userData.businessUnit
        };
        let res: Promise<SubtierSupplierResponseDTO> = firstValueFrom(this.smGeneralService.getSupplierSubtiers(request)).then(result => result);
        return res;
    }

    onSupplierTypeChange(event?: Event, element?: TipQaUiElement): void {
        this.smRecord.vtype = this.smLineItem.vtype;
        this.dataModified();
    }

    onSrCategoryChange(event?: Event, element?: TipQaUiElement): void {
        if (!this.domain.isCreating) {
            this.loadCategoryPreview(this.smLineItem.srCategory);
        } else {
            this.smRecord.srCategory = this.smLineItem.srCategory;
            this.dataModified();
        }
    }

    loadCategoryPreview(category: any): void {
        let request: SrQICRanksPreviewRequestDTO = {
            "supplierNumber": this.domain.currentSupplierNumber,
            "srCategory":     category,
            "businessUnit":   this.domain.supplierBusinessUnit
        };
        this.smGeneralService.previewSrQICRanks(request).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.showWarningMessage(this.warningMessage);
            } else {
                this.previewQicIndex = 0;
                this.previewQicData = {};
                this.previewQicList = [];
                if (data.newPreview) {
                    this.previewQicList = data.srQICRanksList;
                }
                if (this.previewQicList.length > 0) {
                    this.previewQicData = this.previewQicList[0];
                    this.smQAContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUALITATIVE_GRID_CONTAINER;
                    this.smQAGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME;
                    this.smQAGridConfig = this.getPreviewListGridConfig();
                    this.calculateTotalScore();
                    showModal('#srCategoryPreview');
                } else {
                    this.updateSrCategory();
                }
            }
        });
    }

    getPreviewListGridConfig(): TipGridConfig<SrQicRanks> {
        let gridConfig: TipGridConfig<SrQicRanks> = GridComponent.getGridDefaultConfig(this.smQAContainer);
        gridConfig['columns'] = this.smGeneralService.getListGridColumns(this.lang());
        let superOnContentReady: any = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig['onCellClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick ', e);
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };
        gridConfig['onRowUpdated'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
        };
        return gridConfig;
    }

    canQicSitePrev(): boolean {
        return !(this.previewQicIndex > 0);
    }

    canQicSiteNext(): boolean {
        return !(this.previewQicIndex < this.previewQicList.length - 1);
    }

    firstQicSite(): void {
        this.previewQicIndex = 0;
        this.previewQicData = this.previewQicList[0];
        this.calculateTotalScore();
    }

    prevQicSite(): void {
        this.previewQicIndex--;
        this.previewQicData = this.previewQicList[this.previewQicIndex];
        this.calculateTotalScore();
    }

    nextQicSite(): void {
        this.previewQicIndex++;
        this.previewQicData = this.previewQicList[this.previewQicIndex];
        this.calculateTotalScore();
    }

    lastQicSite(): void {
        this.previewQicIndex = this.previewQicList.length - 1;
        this.previewQicData = this.previewQicList[this.previewQicIndex];
        this.calculateTotalScore();
    }

    calculateTotalScore(): void {
        this.previewTotalScore = 0;
        this.previewQicData?.srQicRanks?.forEach(row => this.previewTotalScore += row.score);
        this.previewTotalWeight = 0;
        this.previewQicData?.srQicRanks?.forEach(row => this.previewTotalWeight += row.qicWeight);
    }

    updateSrCategory(): void {
        this.smRecord.srCategory = this.smLineItem.srCategory;
        this.dataModified();
    }

    updateSrCategoryCancel(): void {
        this.smLineItem.srCategory = this.smRecord.srCategory;
    }

    onSubtierTypeChange(event?: Event, element?: TipQaUiElement): void {
        if (this.smLineItem.subtierType == 'Primary') {
            this.smRecord.subtierType = 'P';
        } else if (this.smLineItem.subtierType  == 'Sub-tier') {
            this.smRecord.subtierType = 'S';
        } else if (this.smLineItem.subtierType == 'Both') {
            this.smRecord.subtierType = 'B';
        } else {
            this.smRecord.subtierType = '';
        }

        this.dataModified();
    }

    updateViews(): void {
        this.formatDate();
        this.loadMemoText();
        this.assingViewDataSources(this.criticalView(), this.quantityView(), this.standardView(), this.adminDrawerView());
    }

    loadMemoText(): void {
        let memoRequestDto: MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         this.smRecord.supplierMtsn,
            "businessUnit": this.smRecord.businessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.supplierMasterService.getMemo(memoRequestDto).subscribe(data => {
                this.smRecord.comments = data.text;
                this.refreshDataSource.update(v => v + 1);
            });
        } else {
            this.smRecord.comments = '';
        }
    }

    saveCommentsAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.smRecord.attachmentGrp = attachmentGrp;
        this.smRecord.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCommentsText(): void {
        console.log("updateCommentsText");
        this.smRecord.isCommentsRevised = "T";
        this.dataModified();
    }

    subtierTypeTransform(subtierType?: string): void {
        if (subtierType == 'P') {
            this.smLineItem.subtierType = 'Primary';
            this.smRecord.subtierType = 'P';
        } else if (subtierType == 'S') {
            this.smLineItem.subtierType = 'Sub-tier';
            this.smRecord.subtierType = 'S';
        } else if (subtierType == 'B') {
            this.smLineItem.subtierType = 'Both';
            this.smRecord.subtierType = 'B';
        } else {
            this.smLineItem.subtierType = '';
            this.smRecord.subtierType = '';
        }
    }

    generalTransform(): void {
        this.smRecord.vnumber = this.smRecord.supplier;
        this.smRecord.vname = this.smRecord.supplierName;
        this.smRecord.vstatus = this.smRecord.vstatus;
        this.smRecord.mrp_Status = this.smRecord.mrp_Status;
        this.smRecord.parentVNumber = this.smRecord.parentSupplierID;
        this.smRecord.poYrToDateAmt = this.smRecord.poYearToDate;
        this.smRecord.prevsYrPoTotalAmt = this.smRecord.previousYearPOTotal;
        this.smRecord.pymntYrToDateAmt = this.smRecord.paymentYearToDate;
        this.smRecord.toolMfgOnly = this.smRecord.supplierLimitedToToolManufacturing;
        this.smRecord.vtype = this.smLineItem.vtype;
    }

    loadGVendor(): void {
        if (this.isFromSupplierCategoryUIConfig()) {
            return;
        }
        let gVendorRequestDto: GVendorRequestDTO = {
            "vnumber":      this.domain.currentSupplierNumber,
            "businessUnit": this.domain.supplierBusinessUnit, 
            "siteCode": this.domain.currentSiteCode
        };
        this.initAttachmentBars();
        this.smGeneralService.getGVendor(gVendorRequestDto).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.showWarningMessage(this.warningMessage);
            } else {
                this.orignalSmRecord = lodash.cloneDeep(data);
                this.assignDataTosmRecord(data);
            }
            this.refreshDataSource.update(v => v + 1);
        });
        }

    assignDataTosmRecord(data: GVendorResultDTO): void {
        this.smRecord.supplier = data.vnumber;
        this.smRecord.supplierName = data.vname;

        if (this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' && this.domain.currentSupplier) {
            this.smRecord.mrp_Status = this.domain.currentSupplier.mrp_Status;
            this.smRecord.supplierStatus = this.domain.currentSupplier.supplierStatus || "U";
        } else {
            this.smRecord.mrp_Status = data.vstatus;
            this.smRecord.supplierStatus = data.supplierStatus;
        }

        this.smRecord.parentSupplierID = data.parentVNumber;
        this.smRecord.poYearToDate = data.poYrToDateAmt;
        this.smRecord.previousYearPOTotal = data.prevsYrPoTotalAmt;
        this.smRecord.paymentYearToDate = data.pymntYrToDateAmt;
        this.smRecord.supplierLimitedToToolManufacturing = data.toolMfgOnly;
        this.smRecord.calibrationSupplier = data.calibrationSupplier;
        this.smRecord.suppressEscalationEmail = data.suppressEscalationEmail;
        this.smRecord.attachmentGrp = data.attachmentGrp;
        this.smLineItem.vtype = data.vtype;
        this.smRecord.supplierMtsn = data.supplierMtsn;
        this.smRecord.appliesToFracas = data.appliesToFracas;
        this.smRecord.fromHost = data.fromHost;
        this.smRecord.vstatus = data.vstatus;
        this.smRecord.rStatus = data.rstatus;
        this.smRecord.businessUnit = data.businessUnit;
        this.smRecord.isSupplierSubtier = data.isVendorSubtier;

        this.smRecord.isSmUpdating = "T";
        this.smRecord.isSmCreating = "F";
        this.smRecord.isCommentsRevised = "F";
        this.smRecord.srCategory = data.srCategory;
        this.smLineItem.srCategory = data.srCategory;

        this.subtierTypeTransform(data.subtierType);
        this.smRecord.dateLastLogin = data.dateLastLogin;
        this.smRecord.lastReceipt = data.vlastRec;

        this.commentsAttachSettings.attachmentGrp = this.smRecord.attachmentGrp;
        this.commentsAttachSettings.businessUnit = this.smRecord.businessUnit;
        this.loadMemoText();
    }

    clickAdd(): void {
        this.domain.dataEdited = true;
        this.clearFields();
        this.loadUILayout();
        this.smRecord.isSmUpdating = "F";
        this.smRecord.isSmCreating = "T";
        $('#comments').attr('contenteditable', "true");
    }

    emptySiteInfo(): void {
        this.smRecord.supplier = '';
        this.smRecord.srCategory = this.domain.isCreating ? this.domain.selectedSrCategoryForNewSmRecord : null;
        this.smRecord.supplierName = '';
        this.smRecord.vstatus = 'U';
        this.smRecord.mrp_Status = '';
        this.smRecord.parentSupplierID = '';
        this.smRecord.poYearToDate = 0;
        this.smRecord.paymentYearToDate = 0;
        this.smRecord.previousYearPOTotal = 0;
        this.smRecord.subtierType = 'P';
        this.smRecord.appliesToFracas = 'F';
        this.smRecord.supplierLimitedToToolManufacturing = 'F';
        this.smRecord.calibrationSupplier = 'F'
        this.smRecord.suppressEscalationEmail = 'F';
        this.smRecord.isSmUpdating = 'F';
        this.smRecord.isSmCreating = 'T';
        this.smRecord.isCommentsRevised = 'F';
        this.smRecord.supplierMtsn = 0;
        this.smRecord.attachmentGrp = 0;
        this.smRecord.vtype = this.smLineItem.smSupplierType ? this.smLineItem.smSupplierType[0] : null;
        this.smRecord.pymntYrToDateAmt = 0;
        this.smRecord.comments = '';
        this.smRecord.lastReceipt = null;
        this.smRecord.dateLastLogin = null;
        this.smRecord.supplierStatus = '';
        this.smRecord.siteCode = '';
    }

    setDefaultValues(): void {
        this.smRecord.vstatus = 'U';
        this.smRecord.rStatus = 'A';
        this.smRecord.businessUnit = this.userData.businessUnit;
        this.smRecord.attachmentGrp = 0;
        this.smRecord.appliesToFracas = 'F';
        this.smRecord.fromHost = 'F';
        this.smRecord.toolMfgOnly = 'F';
        this.smRecord.suppressEscalationEmail = 'F';
        this.smRecord.calibrationSupplier = 'F';
        this.smRecord.supplierStatus = 'U';
        this.tempCurrSiteCode = this.domain.getCurrentSiteCode();

        this.subtierTypeTransform(this.smRecord.subtierType);
        this.initAttachmentBars();
        this.setHeaderInfo(this.smRecord);
    }

    clearFields(): void {
        this.emptySiteInfo();
        this.setDefaultValues();
        this.smRecord.isSmUpdating = "F";
        this.smRecord.isSmCreating = "T";
        this.smRecord.isCommentsRevised = "F";
    }

    cancelClick(): void {
        this.loadUILayout();
        if (this.orignalSmRecord) {
            this.assignDataTosmRecord(this.orignalSmRecord);
        } else if (this.domain.currentSupplierNumber) {
            this.loadGVendor();
        } else {
            this.navigate(['/app/suppliermaster/supplierquery']);
        }
        this.smRecord.isCommentsRevised = "F";
        this.domain.setCurrentSiteCode(this.tempCurrSiteCode);
    }

    onNotificationRatingChange(bindValue, id): void {

    }

    openSupplierFindFormForParentSupplier(): void {
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent): void {
        if (supplierRowData[0] && supplierRowData[0].siteCode) {
            this.smRecord.parentSupplierID = supplierRowData[0].supplierNumber;
            this.dataModified();
            this.refreshDataSource.update(v => v + 1);
        }
    }

    supplierDrillDownOpen(): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(this.smRecord.parentSupplierID, this.getVariMessage('SM_PARENT_SUPPLIER_ID'), INFO_DRILLDOWN_TYPE.SUPPLIER)
        });
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            this.domain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.domain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp
                };
            });
            this.commentsAttachSettings = {
                ...this.commentsAttachSettings,
                attachmentGrp: this.smRecord.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, null, "General Comments", this.domain.currentSupplier.supplier)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.commentsAttachSettings],
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.isFromSupplierCategoryUIConfig() && !this.supplierCategoryDomain.saveDataDisable) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
                if (this.domain.dataEdited) {
                    this.showMessageBox("WARN_ON_NAVIGATION", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                                this.domain.dataEdited = false;
                                this.domain.isCreating = false;
                                this.navigate([transitionInfo.goingToState]);
                            });
                        }
                    });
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
}

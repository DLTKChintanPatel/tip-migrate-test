import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import $log from 'hlog';
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiElement } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { SmGeneralService } from "./smGeneral.svc";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { SupplierCategoryDomain } from "../../supplierCategory/supplierCategory.domain";

@Component({
    templateUrl: './smGeneral.html',
    selector: 'sm-general'
})
export class SmGeneralComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smLineItem: any;
    idMaker: number;
    smRecord: any;
    smPwadmin: any;
    smGeneralData: any;
    lookUp: any;
    criticalView: TipQaUiElement[] = [];
    standardView: TipQaUiElement[] = [];
    quantityView: TipQaUiElement[] = [];
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsQuantityView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    sortableOptionsSMDrawer: TipUiSortableOptions;
    receiving: boolean;
    updating: boolean;
    commentsAttachSettings: TipAttachmentSettings;
    standardTextAttachSettings: TipAttachmentSettings;
    location: any;
    tempCurrSiteCode: any;
    orignalSmRecord: any;
    performClickOk: any;
    isSmGeneralViewOnly: boolean;
    previewQicIndex: number;
    previewQicData: any;
    previewQicList: any[];
    smQAContainer: string;
    smQAGenericName: string;
    smQAGridConfig: any;
    previewTotalScore: number;
    previewTotalWeight: number;
    standardTextModalValue: string;
    goingToStateWithoutSaving: any;
    smQAGridHelper: GridHelper;
    stateName: string;
    userCanEdit: boolean;
    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }
   
    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public supplierCategoryDomain: SupplierCategoryDomain,
        public supplierMasterService: SupplierMasterService, public smGeneralService: SmGeneralService) {
		super('smGeneral', domain, tipSharedService, notificationService, supplierMasterService);
        this.stateName = this.uiRouter.globals.current.name;
    }

    ngOnInit(): void {
        super.onInit();
        this.name = 'smGeneral';
        this.isFromSupplierCategoryUIConfig = false;
        this.previewQicIndex = 0;
        this.previewQicData = {};
        this.previewQicList = [];
        if (this.stateName.includes('suppliercategoryuiconfig')) {
            this.isFromSupplierCategoryUIConfig = true;
            this.domain.clear();
            this.smRecord = null;
            this.domain.setSupplierReadOnly(true);
            this.setScreenViewOnly();
            this.initAttachmentBars();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.setLanguageFromUiConfiguration();
        }
        $log.info("tsGeneralInfo7: " + this.domain.accessMap.tsGeneralInfo7);
        if (!this.domain.accessMap.tsGeneralInfo7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsGeneralInfo7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }

        if (this.domain.supplierSelected && !this.domain.isCreating) {
            this.isSmGeneralViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || this.isFromSupplierCategoryUIConfig);
            this.loadGVendor();
        }
        this.smLineItem = {};
        this.activate();
        this.populateCodes();
        this.initUISortingOptions();
        if (this.domain.isCreating) {
            this.clickAdd();
        } else {
            this.loadSMGeneralData();
            this.subtierTypeTransform();
        }

        let self = this;
        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            //self variable is a workaround to access scope variable in events
            self.loadGVendor();
            self.loadSMGeneralData();
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmGeneralViewOnly = !self.userCanEdit;
                if ( self.isSmGeneralViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    self.uiRouter.stateService.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
        });

        this.subscribeToEventQueueService(this.domain, "SITE_CODE_CHANGED", () => {
            //self variable is a workaround to access scope variable in events
            self.loadGVendor();
            self.loadSMGeneralData();
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmGeneralViewOnly = !self.userCanEdit;
                if ( self.isSmGeneralViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    self.uiRouter.stateService.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
        });

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "SR_CATEGORY_UI_CONFIG_LOADED", (event) => {
            let categoryInfo = event.payload;
            if (categoryInfo) {
                this.getSrSetupAndSaveConfiguration(categoryInfo);
            } else {
                this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
                this.loadUILayout();
            }
        });

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "CANCEL_SR_CATEGORY_UI_CONFIG_CHANGES", () => {
            this.domain.clear();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.loadUILayout();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_SAVE", () => {
            self.saveDataForGeneral();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_CANCEL", () => {
            self.cancelClick();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_CREATE", () => {
            self.clickAdd();
        });

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            self.setLanguageFromUiConfiguration();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if ( this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin) {
            this.adminUiDrawer.handleAdminUIPaneOpenClose("SMGeneralParentId", false);
        }
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "supplierCategoryDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    populateCodes() {
        this.smLineItem.abc = [];
        this.smLineItem.abc.push("Primary");
        this.smLineItem.abc.push("Sub-tier");
        this.smLineItem.abc.push("Both");

        this.idMaker = 4;
        this.smLineItem.src = [];
        this.getSRCategoryList().then(data => {
            if (data.srCategoryList) {
                this.smLineItem.src = data.srCategoryList.map(item => item.srCategory).sort();
            }
        });

        this.smLineItem.stList = [];
        this.getSupplierTypeList().then(data => {
            this.smLineItem.stList = data.srVendorTypeList;
            this.smLineItem.smSupplierType = [];
            for (var j = 0; j < this.smLineItem.stList.length; j++) {
                this.smLineItem.smSupplierType.push(this.smLineItem.stList[j].vendorType);
            }
            this.smLineItem.smSupplierType.sort();
        });
    }

    activate() {
        super.activate();
        this.lookUp = {};
        this.smRecord = {};
        this.smGeneralData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getSmPwadmin();
    }

    updateSMGeneral() {
        if(this.isFromSupplierCategoryUIConfig) {
            console.log('updateSMGeneral');
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.vendorTypeValidate = this.lookUpUIElementById.get('supplierType').validationType;
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.parentVNumberValidate = this.lookUpUIElementById.get('parentSupplierID').validationType;
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory.lockParentVNumberFld = this.lookUpUIElementById.get('parentSupplierID').isLocked ? 'T' : 'F';
            this.removeSrCategoryFromAdminDrawerView();
            let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView, true);
            let quantityView = uiLayoutUtils.getViewWithoutDataSources(this.quantityView, true);
            let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView, true);
            let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);

            let uiLayout = {
                "criticalView":    criticalView,
                "quantityView":    quantityView,
                "standardView":    standardView,
                "adminDrawerView": adminDrawerView
            };
            let uiLayoutString = JSON.stringify(uiLayout);
            this.supplierCategoryDomain.generalUILayout = uiLayoutString;
            this.supplierCategoryDomain.generalUILayoutChanged = true;
            this.supplierCategoryDomain.dataModified();
            this.supplierCategoryDomain.setOriginalSrCategorySpecificData(this.supplierCategoryDomain.srCategorySpecificData);
        }
    }

    removeSrCategoryFromAdminDrawerView() {
        let srCategoryElement = this.adminDrawerView.find(item => item.id === 'srCategory');
        let index = this.adminDrawerView.indexOf(srCategoryElement);
        if (!isNullOrEmpty(srCategoryElement) && index > -1) {
            this.adminDrawerView.splice(index, 1);
            this.criticalView.push(srCategoryElement);
        }
    }

        /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsSMDrawer = this.getSortableOptionsProperties("adminDrawerView")
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties("criticalView")
        this.sortableOptionsQuantityView = this.getSortableOptionsProperties("quantityView");
        this.sortableOptionsStandardView = this.getSortableOptionsProperties("standardView");

        if (this.userData.isWebAdmin == false
            || this.isFromSupplierCategoryUIConfig == false
            || (this.supplierCategoryDomain && this.supplierCategoryDomain.isSrSetupReadOnly)) {
            this.sortableOptionsSMDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsQuantityView = {
                "disabled": true,
            };
            this.sortableOptionsStandardView = {
                "disabled": true,
            };
        }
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
                    this.updateSMGeneral();
                }
                this.updating = false;
            }
        };
    }


    initAttachmentBars(): void {
        $log.info("initAttachmentBars");
        this.commentsAttachSettings = {
            "isViewOnly":          this.isFromSupplierCategoryUIConfig,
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

    assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(standardView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(quantityView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView);
    }

    defaultUiFields() {
        this.standardView = [

        ];
        this.adminDrawerView = [

        ];
        this.criticalView = [
            {
                "id":                "supplier",
                "elementType":       "input",
                "displayLabelID":    "SM_SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        this.domain.isCreating ? false : true,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "supplier",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "SUPPLIER"
            },
            {
                "id":                      "parentSupplierID",
                "elementType":             "searchableinput",
                "displayLabelID":          "SM_PARENT_SUPPLIER_ID",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.smRecord,
                "bindValue":               "parentSupplierID",
                "ngChangeEvent":       this.dataModified.bind(this),
                "ngClickEvent":        this.openSupplierFindFormForParentSupplier.bind(this),
                "isLockIconVisible":       this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin,
                "isLookupIconVisible":     this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin,
                "isNullIconVisible":       this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin,
                "isDrilldown":             true,
                "drilldownClickEvent": this.supplierDrillDownOpen.bind(this),
                "helpdoc_key":             "PARENT_SUPPLIER_ID"
            },
            {
                "id":                "poYearToDate",
                "elementType":       "number",
                "displayLabelID":    "SM_PO_YEAR_TO_DATE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "poYearToDate",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "PO_YEAR_TO_DATE",
                "integerLen":        11,
                "floatLen":          4
            },
            {
                "id":                "supplierName",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "SM_SUPPLIER_NAME",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "supplierName",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "SUPPLIER_NAME"
            },
            {
                "id":                "subtierType",
                "elementType":       "dropdown",
                "displayLabelID":    "SM_SUBTIER_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":    this.smLineItem,
                "bindValue":         "subtierType",
                "dropdownselection": "abc",
                "ngChangeEvent": this.onSubtierTypeChange.bind(this),
                "helpdoc_key":       "SUB_TIER_TYPE"
            },
            {
                "id":                "paymentYearToDate",
                "elementType":       "number",
                "displayLabelID":    "SM_PAYMENT_YEAR_TO_DATE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "paymentYearToDate",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "PAYMENT_YEAR_TO_DATE",
                "integerLen":        11,
                "floatLen":          4
            },
            {
                "id":                "srCategory",
                "elementType":       "dropdown",
                "displayLabelID":    "SM_SR_CATEGORY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSource":    this.smLineItem,
                "bindValue":         "srCategory",
                "dropdownselection": "src",
                "ngChangeEvent": this.onSrCategoryChange.bind(this),
                "helpdoc_key":       "SR_CATEGORY"
            },
            {
                "id":                "appliesToFracas",
                "elementType":       "checkbox",
                "displayLabelID":    "SM_APPLIES_TO_FRACAS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "appliesToFracas",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "APPLIES_TO_FRACAS"
            },
            {
                "id":                "previousYearPOTotal",
                "elementType":       "number",
                "displayLabelID":    "SM_PREVIOUS_YEAR_PO_TOTAL",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "previousYearPOTotal",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "PREVIOUS_YEAR_PO_TOTAL"
            },
            {
                "id":                      "supplierType",
                "elementType":             "dropdown",
                "displayLabelID":          "SM_SUPPLIER_TYPE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.smLineItem,
                "bindValue":               "vtype",
                "dropdownselection":       "smSupplierType",
                "ngChangeEvent":       this.onSupplierTypeChange.bind(this),
                "isLookupIconVisible":     (this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin),
                "isNullIconVisible":       (this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin),
                "isValidationIconVisible": (this.isFromSupplierCategoryUIConfig && this.userData.isWebAdmin),
                "helpdoc_key":             "SUPPLIER_TYPE"
            },
            {
                "id":                "supplierLimitedToToolManufacturing",
                "elementType":       "checkbox",
                "displayLabelID":    "SM_SUPPLIER_LIMITED_TO_TOOL_MFG_ONLY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "supplierLimitedToToolManufacturing",
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "SUPPLIER_LIMITED_TO_TOOL"
            },
            {
                "id":             "mrp_Status",
                "elementType":    "input",
                "displayLabelID": "SM_MRP_STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.smRecord,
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
                "dataSource": this.smRecord,
                "bindValue":      "supplierStatus",
            }
        ];
        this.quantityView = [
            /* {
                id: "mrp_Status",
                elementType: "input",
                displayLabelID: "SM_MRP_STATUS",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSource: this.smRecord,
                bindValue: "mrp_Status",
            },
            {
                id: "supplierStatus",
                elementType: "input",
                displayLabelID: "SM_SUPPLIER_STATUS",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSource: this.smRecord,
                bindValue: "supplierStatus",
                "helpdoc_key": "SUPPLIER_STATUS"
            },*/
            {
                "id":             "lastReceipt",
                "elementType":    "date",
                "displayLabelID": "SM_LAST_RECEIPT",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.smRecord,
                "bindValue":      "lastReceipt",
                //"ngChangeEvent": this.dataModified.bind(this),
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
                "dataSource": this.smRecord,
                "bindValue":      "dateLastLogin",
                //"ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":    "DATE_LAST_LOGGED_IN "
            },
            {
                "id":                      "comments",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "SM_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.smRecord,
                "bindValue":               "comments",
                "width":                   "col-xs-12 col-sm-12 col-md-12",
                "attachmentSettings":  this.commentsAttachSettings,
                "attachmentSaveEvent": this.saveCommentsAttachments,
                "ngChangeEvent":       this.updateCommentsText.bind(this),
                "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ];
        if (this.isFromSupplierCategoryUIConfig && this.supplierCategoryDomain) {
            [ ...this.criticalView,
                ...this.standardView,
                ...this.quantityView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.supplierCategoryDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadSMGeneralData() {
        $log.info("loadSMGeneralData");
        this.bindDataToScreen();
    }

    processGeneral( path ) {
        this.location.path( path );
    }

        /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        this.smRecord = this.smGeneralData.smResults ? this.smGeneralData.smResults : this.smRecord;
        if ( this.smGeneralData.smResults) {
            this.smRecord.isSmUpdating = "T";
            this.smRecord.isSmCreating = "F";
        } else {
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
        }
        this.smRecord.isCommentsRevised = "F";
        this.smRecord.siteCode = this.domain.getCurrentSiteCode();
        this.tempCurrSiteCode = this.smRecord.siteCode;
        //this.loadMemoText();
        this.smLineItem.smResults = this.smRecord;
        this.formatDate();
        this.loadUILayout();
    }

    navigateToGeneral(params) {
        this.uiRouter.stateService.go('app.suppliermaster.smgeneral', params);
    }

    fieldsToBeWipedOut(currentView, newUiLayoutObj) {
        currentView.forEach(item => {
            let inCritView = newUiLayoutObj.criticalView.find(ele => ele.id == item.id);
            let inStadView = newUiLayoutObj.standardView.find(ele => ele.id == item.id);
            let inQtyView = newUiLayoutObj.quantityView.find(ele => ele.id == item.id);
            if (isNullOrEmpty(inCritView) && isNullOrEmpty(inStadView) && isNullOrEmpty(inQtyView)) {
                if (this.lookUpUIElementById.get(item.id).isCustomElement === true) {
                    this.customElementData[item.id] = null;
                } else {
                    this.smRecord[item.bindValue] = null;
                }
            }
        });
    }

    getNewUILayout(params: LoadLayoutRequestDTO) {
        return super.loadUILayout(params).then(result => {
            if (result && lodash.isString(result.layoutObject)) {
                let newUiLayoutObj = JSON.parse(result.layoutObject);
                this.fieldsToBeWipedOut(this.criticalView, newUiLayoutObj);
                this.fieldsToBeWipedOut(this.standardView, newUiLayoutObj);
                this.fieldsToBeWipedOut(this.quantityView, newUiLayoutObj);
            }
        });
    }

    wipeOutDataOfHiddenFields(data) {
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   'smGeneral',
            "typeCode":     data.srCategory,
            "typeRev":      data.srCategoryRev,
            "businessUnit": this.userData.businessUnit
        };
        return this.getNewUILayout(params);
    }

    saveDataForGeneral() {
        if (this.domain.isCreating || (this.domain.srSetup.srCategory == this.smLineItem.srCategory)) {
            this.saveData();
            return;
        }

        let message = this.getVariMessage("DO_YOU_WISH_TO_WIPE_OUT_THE_DATA_OR_KEEP_THE_DATA_STORED_FOR_SUPPLIER_CATEGORY");
        this.messageDialogBoxService
            .show(message, this.enums.MESSAGE_DIALOG_BOX.WIPEKEEPCANCEL)
            .then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.CANCEL) {
                    this.cancelClick();
                    this.domain.dataEdited = false;
                    this.domain.isCreating = false;
                } else if (res == this.enums.MESSAGE_DIALOG_BOX.WIPE) {
                    let params = {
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

    saveData(acceptWarning?: boolean) {
        if (this.validateRequiredField()) {
            if (this.validateSubtierType()) {
                this.smRecord.supplierType = this.smLineItem.supplierType;
                this.smRecord.srCategory = this.smLineItem.srCategory ;
                this.formatDate();
                this.generalTransform();
                let smRecordParms: any = {
                    "supplierType":             this.smRecord.supplierType,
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
                    "isSmUpdating":             this.domain.isCreating ? "F" : "T",
                    "isSmCreating":             this.domain.isCreating ? "T" : "F",
                    "isCommentsRevised":        this.smRecord.isCommentsRevised,
                    "supplierMtsn":             this.smRecord.supplierMtsn ? this.smRecord.supplierMtsn : 0,
                    "attachmentGrp":            this.smRecord.attachmentGrp ? this.smRecord.attachmentGrp : 0,
                    "vtype":                    this.smRecord.vtype,
                    "pymntYrToDateAmt":         this.smRecord.paymentYearToDate,
                    "businessUnit":             this.smRecord.businessUnit,
                    "fromHost":                 this.smRecord.fromHost,
                    "rstatus":                  this.smRecord.rstatus,
                    "supplierStatus":           this.smRecord.supplierStatus,
                    "comments":                 this.smRecord.comments,
                    "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false,
                    "defaultSiteCode":          this.userData.businessUnitObj.defaultSiteCode,
                    "acceptWarning":            acceptWarning
                };

                if (this.orignalSmRecord && this.orignalSmRecord.data) {
                    smRecordParms.vpercentGoal = this.orignalSmRecord.data.vpercentGoal;
                    smRecordParms.vnumberGoal = this.orignalSmRecord.data.vnumberGoal;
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
                this.smGeneralService.saveSmGeneral(smRecordParms)
                    .subscribe(data => {
                        $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            if (data.validationFailed) {
                                this.handleValidationErrors(message);
                            } else {
                                this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        } else {
                            if (data.defualtSiteCreated) {
                                this.domain.setCurrentSiteCode(this.userData.businessUnitObj.defaultSiteCode);
                                this.smRecord.siteCode = this.userData.businessUnitObj.defaultSiteCode;
                            }
                            if (this.domain.isCreating) {
                                this.domain.supplierList.push(this.smRecord);
                                this.smListGridData.push(this.smRecord);
                                this.domain.currentGridResults.push(this.smRecord);
                                this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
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
                            let dataSegmentsToSave = this.createCustomElementDataDto();
                            if (dataSegmentsToSave && dataSegmentsToSave.length > 0) {
                                this.saveCustomElementsData(this.smRecord).then(() => {
                                    this.stepsToPerformAfterCustomDataHandled();
                                });
                            } else {
                                this.stepsToPerformAfterCustomDataHandled();
                            }
                        }
                    });
            } else {
                this.warningMessage = this.vari[0].SUPPLIER_NUMBER + " " + this.smRecord.supplier + " " + this.vari[0].SUPPLIER_SUBTIER_TYPE_WARNING;
                showModal("#warningMess");
            }
        } else {
            this.drawRedBorders();
        }
    }

    stepsToPerformAfterCustomDataHandled() {
        this.tempCurrSiteCode = this.domain.getCurrentSiteCode();
        this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
        this.getSrSetupRecord(this.smRecord).then(data => {
            this.domain.setSrSetup(data);
            this.loadUILayout();
        });
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        } else {
            showModal("#warningMess");
        }
    }

    handleValidationErrors(message: string): void {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
    }

    validateSubtierType() {
        let response = true;
        if (this.smRecord.isSupplierSubtier && (this.orignalSmRecord.data.subtierType == "B" || this.orignalSmRecord.data.subtierType == "S")) {
            if ((this.orignalSmRecord.data.subtierType != this.smRecord.subtierType) && this.smRecord.subtierType == "P") {
                response = false;
            }
        }
        return response;
     }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
            For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

        /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isSmGeneralViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
    }

        /**Validate required fields */
    validateRequiredField() {
        let isValid = true;
        if (this.lookUpUIElementById.get("supplier").isRequired && !this.smRecord.supplier) {
            isValid = isValid ? false : isValid;
        }

        if (this.lookUpUIElementById.get("supplierName").isRequired && !this.smRecord.supplierName) {
            isValid = isValid ? false : isValid;
        }

        if (this.lookUpUIElementById.get("subtierType").isRequired && !this.smRecord.subtierType) {
            isValid = false;
        }

        if (this.lookUpUIElementById.get("srCategory").isRequired && !this.smRecord.srCategory) {
            isValid = false;
        }

        if (!isValid) {
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS'];
            showModal('#warningMess');
        }

        return isValid;
    }

        /**Draw red borders around required fields. */
    drawRedBorders() {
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
    eraseRedBorders() {
        this.lookUpUIElementById.get("supplier").drawRedBorder = false;
    }

        /**Draw red asterisk after field label */
    drawAsterisks() {
        this.lookUpUIElementById.get("supplier").isRequired = true;
        this.lookUpUIElementById.get("subtierType").isRequired = true;
        this.lookUpUIElementById.get("srCategory").isRequired = true;
    }

        /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.smLineItem.supplierType = this.smRecord.supplierType;
        this.smLineItem.srCategory = this.smRecord.srCategory;
        if ( this.smLineItem.subtierType == 'Primary') {
            this.smRecord.subtierType = 'P';
        } else if ( this.smLineItem.subtierType == 'Both') {
            this.smRecord.subtierType = 'B';
        } else if ( this.smLineItem.subtierType == 'Sub-tier') {
            this.smRecord.subtierType = 'S';
        } else {
            this.smRecord.subtierType = '';
        }
    }

        /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(): Promise<any> {
        let srCategory = this.isFromSupplierCategoryUIConfig ?
            lodash.get( this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory') : this.domain.srSetup.srCategory;
        let typeRev = this.isFromSupplierCategoryUIConfig ?
            lodash.get( this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev') : this.domain.srSetup.srCategoryRev;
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
            return super.loadUILayout(params).then(result =>{
                $log.info("loadUILayout received: ", result);
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.quantityView) {
                            this.quantityView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    this.defaultUiFields();
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + srCategory);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
                let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.enableDisableField();
                if (this.smRecord) {
                    if ((this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW')) {
                        this.setScreenViewOnly();
                    }
                }
                this.drawAsterisks();
                this.applyMenuItemAccess();
                if ( this.isSmGeneralViewOnly ) {
                    this.setScreenViewOnly();
                }
                $('#comments').attr('contenteditable', !(this.lookUpUIElementById.get("comments").isReadOnly) == true ? "true": "false");
                if (this.isFromSupplierCategoryUIConfig) {
                    this.uiConfigSetup();
                }
                this.loadCustomElementsData(this.smRecord, true);
                this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.quantityView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    /** Disable and enable field based on SM type */
    enableDisableField() {
        let smType = this.domain.srSetup;
        if (smType) {
            this.lookUpUIElementById.get("parentSupplierID").isReadOnly = smType.lockParentVNumberFld === 'T';
            this.lookUpUIElementById.get("srCategory").isReadOnly = this.domain.isCreating;
        }
    }

    getSrSetupAndSaveConfiguration(categoryInfo) {
        this.getSrSetupRecord(categoryInfo).then(data => {
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory = data;
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.saveConfiguration();
        });
    }

        /** Save UI layout configuration into the database */
    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let srCategory = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory');
        let typeRev = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev');

        let criticalView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.criticalView, true);
        let quantityView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.quantityView, true);
        let standardView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.standardView, true);
        let adminDrawerView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);

        let uiLayout: any = { "criticalView": criticalView, "quantityView": quantityView, "standardView": standardView, "adminDrawerView": adminDrawerView };
        let uiLayoutString: string = JSON.stringify(uiLayout);  //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     srCategory,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result =>{
            if (result.message) {
                let warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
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
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.adminDrawerView ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSMGeneral.bind(this));
    }

    setTypeCodes(): void {
        let self = this;
        if (self.lookUpUIElementById) {
            self.lookUpUIElementById.get("supplierType").validationType = self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.vendorTypeValidate;
            self.lookUpUIElementById.get("parentSupplierID").validationType = self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.parentVNumberValidate;
            self.lookUpUIElementById.get("parentSupplierID").isLocked = self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.lockParentVNumberFld == 'T' ? true : false;
        }
    }

    getSRCategory(id: number) {
        let i: any;
        for (i in this.smLineItem.src) {
            if (this.smLineItem.src[i].id == id) {
                return this.smLineItem.src[i].name;
            }
        }
    }

    getSupplierTypeList() {
        let request = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        let res =  firstValueFrom( this.smGeneralService.getSupplierType(request) ).then(result => result);
        return res;
     }

    getSupplierSubtiers() {
        let request = {
            "siteCode":       this.smRecord.siteCode,
            "supplierNumber": this.smRecord.supplier,
            "businessUnit":   this.userData.businessUnit
        };
        let res = firstValueFrom(this.smGeneralService.getSupplierSubtiers(request)).then(result => result);
        return res;
    }

    onSupplierTypeChange(bindValue, id) {
        this.smRecord.vtype = this.smLineItem.vtype;
        this.dataModified();
    }

    onSrCategoryChange(bindValue, id) {
        if (!this.domain.isCreating) {
            this.loadCategoryPreview(this.smLineItem.srCategory);
        } else {
            this.smRecord.srCategory = this.smLineItem.srCategory;
            this.dataModified();
        }
    }

    loadCategoryPreview(category) {
        let request = {
            "supplierNumber": this.domain.currentSupplierNumber,
            "srCategory":     category,
            "businessUnit":   this.domain.supplierBusinessUnit
        };
        this.smGeneralService.previewSrQICRanks(request)
            .subscribe(data => {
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
                        this.smQAContainer = 'smQAContainer';
                        this.smQAGenericName = this.enums.SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME;
                        this.smQAGridConfig = this.getPreviewListGridConfig();
                        this.calculateTotalScore();
                        showModal('#srCategoryPreview');
                    } else {
                        this.updateSrCategory();
                    }
                }
            });
    }

    getPreviewListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.smQAContainer);
        gridConfig['columns'] = this.smGeneralService.getListGridColumns(this.vari[0]);
        // gridConfig['editing'] =  {
        //     "mode": 'cell'
        // };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig['onCellClick'] = (e) =>{
            $log.info('onCellClick ', e);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        // gridConfig['bindingOptions'] =  {
        //     "dataSource":            'vm.previewQicData.srQicRanks',
        //     'editing.allowUpdating': false,
        //     'editing.allowAdding':   false,
        // };
        gridConfig['onRowUpdated'] = (e) =>{
            $log.info('onRowUpdated', e);
        };
        // gridConfig['stateStoring'] = initGridStateStoring(this, this.smQAContainer, this.smQAGenericName);
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smQAContainer, this.smQAGenericName, this.gridConfigList, this.vari[0]);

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

    calculateTotalScore() {
        let totalScore = 0;
        if (this.previewQicData.srQicRanks) {
            for (let i = 0;i < this.previewQicData.srQicRanks.length;i++) {
                totalScore = totalScore + this.previewQicData.srQicRanks[i].score;
            }
        }
        this.previewTotalScore = totalScore;

        let totalWeight = 0;
        if (this.previewQicData.srQicRanks) {
            for (let i = 0;i < this.previewQicData.srQicRanks.length;i++) {
                // this.smQAGridData[i].score = (this.smQAGridData[i].qicWeight/100)*this.smQAGridData[i].rank
                totalWeight = totalWeight + this.previewQicData.srQicRanks[i].qicWeight;
            }
        }
        this.previewTotalWeight = totalWeight;
    }

    updateSrCategory() {
        this.smRecord.srCategory = this.smLineItem.srCategory;
        this.dataModified();
    }

    updateSrCategoryCancel() {
        this.smLineItem.srCategory = this.smRecord.srCategory;
    }

    onSubtierTypeChange(bindValue, id) {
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
        $log.info('updateViews');
        this.formatDate();
        this.populateCodes();
        this.loadMemoText();
        this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
    }

    loadMemoText(): void {
        $log.info("loadMemoText: ", this.smRecord.supplierMtsn);
        let memoRequestDto = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         this.smRecord.supplierMtsn,
            "businessUnit": this.smRecord.businessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.supplierMasterService.getMemo(memoRequestDto)
                .subscribe(data => {
                    this.smRecord.comments = data.text;
                    $log.info("memo:" + data.text);
                });
        } else {
            this.smRecord.comments = '';
        }
    }

    saveCommentsAttachments(attachmentGrp): void {
        this.smRecord.attachmentGrp = attachmentGrp;
        this.smRecord.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCommentsText() {
        console.log("updateCommentsText");
        this.smRecord.isCommentsRevised = "T";
        this.dataModified();
    }

    appendStandardText(): void {
        this.smLineItem.descriptionText = (this.smLineItem.descriptionText || '') + '\n' + (this.standardTextModalValue || '');
        this.updateCommentsText();

        if (this.standardTextAttachSettings.attachmentGrp != 0) {
            var copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.commentsAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.commentsAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.commentsAttachSettings.attachmentGrp;

            firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO))
                .then(result => {
                    this.smRecord.attachmentGrp = this.commentsAttachSettings.attachmentGrp = result;
                    this.smRecord.isAttachmentRevised = 'T';
                });
        }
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
        //this.smRecord.vlastRec = this.smLineItem.lastReceipt;
        this.smRecord.poYrToDateAmt = this.smRecord.poYearToDate;
        this.smRecord.prevsYrPoTotalAmt = this.smRecord.previousYearPOTotal;
        this.smRecord.pymntYrToDateAmt = this.smRecord.paymentYearToDate;
        //this.smrecord.SrCategory = ;
        //this.smrecord.subtierType = ;
        //this.smrecord.appliesToFracas = ;
        this.smRecord.toolMfgOnly = this.smRecord.supplierLimitedToToolManufacturing;
        this.smRecord.vtype = this.smLineItem.vtype;
        //this.smrecord.businessUnit = ;
        //this.smRecord.dateLastLogin = this.smLineItem.dateLastLogin;
        //this.smrecord.pymntYrToDateAmt = ;
    }

    loadGVendor() {
        if (this.isFromSupplierCategoryUIConfig) {
            return;
        }
        let gVendorRequestDto = {
            "vnumber":      this.domain.currentSupplierNumber,
            "businessUnit": this.domain.supplierBusinessUnit
        };
        this.initAttachmentBars();
        this.dataService.getGVendor(gVendorRequestDto)
            .then(data => {
                //this.smRecord = {};
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    this.showWarningMessage(this.warningMessage);
                } else {
                    this.orignalSmRecord = lodash.cloneDeep(data);
                    this.assignDataTosmRecord(data);
                }
            });
        }

    assignDataTosmRecord(data) {
        $log.info("assignDataTosmRecord");
        this.smRecord.supplier = data.data.vnumber;
        this.smRecord.supplierName = data.data.vname;

        if (this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' && this.domain.currentSupplier) {
            this.smRecord.mrp_Status = this.domain.currentSupplier.mrp_Status;
            this.smRecord.supplierStatus = this.domain.currentSupplier.supplierStatus || "U";
        } else {
            this.smRecord.mrp_Status = data.data.vstatus;
            this.smRecord.supplierStatus = data.data.supplierStatus;
        }

        this.smRecord.parentSupplierID = data.data.parentVNumber;
        this.smRecord.poYearToDate = data.data.poYrToDateAmt;
        this.smRecord.previousYearPOTotal = data.data.prevsYrPoTotalAmt;
        this.smRecord.paymentYearToDate = data.data.pymntYrToDateAmt;
        this.smRecord.supplierLimitedToToolManufacturing = data.data.toolMfgOnly;
        this.smRecord.attachmentGrp = data.data.attachmentGrp;
        this.smLineItem.vtype = data.data.vtype;
        this.smRecord.supplierMtsn = data.data.supplierMtsn;
        this.smRecord.appliesToFracas = data.data.appliesToFracas;
        this.smRecord.fromHost = data.data.fromHost;
        this.smRecord.vstatus = data.data.vstatus;
        this.smRecord.rstatus = data.data.rstatus;
        this.smRecord.businessUnit = data.data.businessUnit;
        this.smRecord.isSupplierSubtier = data.data.isVendorSubtier;

        this.smRecord.isSmUpdating = "T";
        this.smRecord.isSmCreating = "F";
        this.smRecord.isCommentsRevised = "F";
        this.smRecord.srCategory = data.data.srCategory;
        this.smLineItem.srCategory = data.data.srCategory;

        this.subtierTypeTransform(data.data.subtierType);
        this.smRecord.dateLastLogin = data.data.dateLastLogin ? frmtDateToDate(data.data.dateLastLogin) : null;
        this.smRecord.lastReceipt = data.data.vlastRec ? frmtDateToDate(data.data.vlastRec) : null;

        this.commentsAttachSettings.attachmentGrp = this.smRecord.attachmentGrp;
        this.commentsAttachSettings.businessUnit = this.smRecord.businessUnit;
        this.loadMemoText();
    }

    clickAdd() {
        $log.info('clickAdd');
        this.domain.dataEdited = true;
        this.clearFields();
        this.loadUILayout();
        this.smRecord.isSmUpdating = "F";
        this.smRecord.isSmCreating = "T";
        $log.info('clickAdd: ', this.commentsAttachSettings);
        $('#comments').attr('contenteditable', "true");
    }

    emptySiteInfo() {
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

    setDefaultValues() {
        this.smRecord.vstatus = 'U';
        this.smRecord.rstatus = 'A';
        this.smRecord.businessUnit = this.userData.businessUnit;
        this.smRecord.attachmentGrp = 0;
        this.smRecord.appliesToFracas = 'F';
        this.smRecord.fromHost = 'F';
        this.smRecord.toolMfgOnly = 'F';
        this.smRecord.supplierStatus = 'U';
        this.tempCurrSiteCode = this.domain.getCurrentSiteCode();

        this.subtierTypeTransform(this.smRecord.subtierType);
        this.initAttachmentBars();
        this.setHeaderInfo(this.smRecord);
    }

    clearFields() {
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
            this.uiRouter.stateService.go('app.suppliermaster.supplierquery');
        }
        this.smRecord.isCommentsRevised = "F";
        this.domain.setCurrentSiteCode(this.tempCurrSiteCode);
        }

        onNotificationRatingChange(bindValue, id) {

    }

    openZoomMemoForm(element) {
        // this.zoomElement = element;
        // angular.element("#zoomMemo").modal("show");
        // openZoomMemoForm(this);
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
        }
    }

    supplierDrillDownOpen() {
        // this.findFormLoaded.infoDrillDown = true;
        // setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
        //     this.viewInfoDrilldown(this.smRecord.parentSupplierID, this.vari[0].SM_PARENT_SUPPLIER_ID, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER);
        // }, 0);
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo ?: StateTransitionInfo ): boolean {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (transitionInfo) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (this.domain.dataEdited) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        //cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                                            this.domain.dataEdited = false;
                                            this.domain.isCreating = false;
                                            this.domain.setSrSetup(this.domain.getOriginalSrSetup());
                                            this.cancelClick();
                                            this.uiRouter.stateService.go(this.goingToStateWithoutSaving, {});
                                        //});
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return true;
    }
}
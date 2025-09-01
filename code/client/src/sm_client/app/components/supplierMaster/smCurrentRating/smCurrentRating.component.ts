import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierListResultDTOExt, SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmCurrentRatingService } from "./smCurrentRating.svc";
// TODO: Fix hlog import - import $log from "hlog";
import { GVendorRequestDTO } from "src/sm_client/app/common/dataservice/dto/gVendorRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { SupplierCategoryDomain } from "../../supplierCategory/supplierCategory.domain";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { GVendorResultDTO } from "src/sm_client/app/common/dataservice/dto/gVendorResultDTO.model";
import { SmCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/smCreateOrUpdateRequestDTO.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";

@Component({
    selector: 'sm-current-rating',
    templateUrl: './smCurrentRating.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipUiSortableComponent,
        TipAdminUiDrawerComponent,
        DataSegmentFindFormComponent,
        TipAttachmentBarComponent,
        TipQaUiComponent
    ]
})
export class SmCurrentRatingComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    criticalView: TipQaUiElement[] = [];
    ratingSummary: TipQaUiElement[] = [];
    ratingGoals: TipQaUiElement[] = [];
    lookUp: any;
    orignalSmRecord: GVendorResultDTO & SupplierListResultDTOExt;
    userCanEdit: boolean;
    smCurrentRatingViewOnly: boolean;
    receiving: boolean;
    updating: boolean;
    sortableOptionsSMDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsRatingSummaryView: TipUiSortableOptions;
    sortableOptionsRatingGoalsView: TipUiSortableOptions;
    currentRating: any;
    smRecord: any;
    suppliermasterSelectedRow: SupplierListResultDTOExt;
    performClickOk: any;
    goingToStateWithoutSaving: string;
    stateName: string;
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element);
    }
    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;

    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public notificationService: NotificationService, public supplierCategoryDomain: SupplierCategoryDomain, public supplierMasterService: SupplierMasterService, public smCurrentRatingService: SmCurrentRatingService, private router: Router) {
		super('smCurrentRating', domain, tipSharedService, notificationService, supplierMasterService);
        this.stateName = this.navigationService.getCurrentState().name;
    }

    ngOnInit(): void {
        super.onInit();
        this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
        this.isFromSupplierCategoryUIConfig = false;
        if (this.stateName.includes('suppliercategoryuiconfig')) {
            this.isFromSupplierCategoryUIConfig = true;
            this.supplierCategoryDomain.isFromSuppplierUiConfig = true;
            this.domain.clear();
            this.smRecord = null;
            this.domain.setSupplierReadOnly(true);
            this.setScreenViewOnly();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.setLanguageFromUiConfiguration();
        }
        this.isSmCurrentRatingViewOnly();
        this.activate();
        this.initUISortingOptions();
        this.loadSMCurrentRatingData();

        let self = this;
        this.subscribeToEventQueueService(this.domain, "SITE_CODE_CHANGED", () => {
            //self variable is a workaround to access scope variable in events
            if (self.suppliermasterSelectedRow) {
                self.isSmCurrentRatingViewOnly();
                self.loadCurrentRatings();
            }
        });

        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            //self variable is a workaround to access scope variable in events
            if (self.suppliermasterSelectedRow) {
                self.isSmCurrentRatingViewOnly();
                self.loadCurrentRatings();
            }
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_SAVE", () => {
            self.saveData();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_CANCEL", () => {
            self.cancelClick();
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

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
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
    
    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "supplierCategoryDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    updateSMCurrentRating(): void {
        console.log('updateSMCurrentRating');
        this.updateCustomElementValidations();
        // this.removeSrCategoryFromAdminDrawerView();
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView, true);
        let ratingSummary = uiLayoutUtils.getViewWithoutDataSources(this.ratingSummary, true);
        let ratingGoals = uiLayoutUtils.getViewWithoutDataSources(this.ratingGoals, true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);

        let uiLayout = {
            "criticalView":    criticalView,
            "ratingSummary":   ratingSummary,
            "ratingGoals":     ratingGoals,
            "adminDrawerView": adminDrawerView
        };
        let uiLayoutString = JSON.stringify(uiLayout);
        this.supplierCategoryDomain.generalUILayout = uiLayoutString;
        this.supplierCategoryDomain.generalUILayoutChanged = true;
        this.supplierCategoryDomain.dataModified();
        this.supplierCategoryDomain.setOriginalSrCategorySpecificData(this.supplierCategoryDomain.srCategorySpecificData);
    }

    activate(): void {
        super.activate();
        this.lookUp = {};
        this.orignalSmRecord = {};
    }

    isSmCurrentRatingViewOnly(): void {
        if (!this.domain.accessMap.tsCurrentRatings7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.router.navigate(['error'], { queryParams: { "data": this.warningMessage } });
        } else if (this.domain.accessMap.tsCurrentRatings7 == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        if (this.domain.currentSupplier && this.domain.currentSupplier.businessUnit && this.domain.currentSupplier.businessUnit != this.userData.businessUnit) {
            this.userCanEdit = false;
        }
        this.smCurrentRatingViewOnly = (!this.userCanEdit);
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
                    this.updateSMCurrentRating();
                }
                this.updating = false;
            }
        };
    }
    
    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
        this.sortableOptionsSMDrawer = this.getSortableOptionsProperties("adminDrawerView");
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties("criticalView");
        this.sortableOptionsRatingSummaryView = this.getSortableOptionsProperties("ratingSummary");
        this.sortableOptionsRatingGoalsView = this.getSortableOptionsProperties("ratingGoals");
        if (this.userData.isWebAdmin == false
            || this.isFromSupplierCategoryUIConfig == false
            || (this.supplierCategoryDomain && this.supplierCategoryDomain.isSrSetupReadOnly)) {
            this.sortableOptionsSMDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsRatingSummaryView = {
                "disabled": true,
            };
            this.sortableOptionsRatingGoalsView = {
                "disabled": true,
            };
        }
    }

    assignViewDataSources(criticalView: TipQaUiElement[], ratingSummary: TipQaUiElement[], adminDrawerView: TipQaUiElement[], 
        ratingGoals: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(ratingSummary);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(ratingGoals);
    }

    defaultUiFields(): void {
        this.adminDrawerView = [

        ];
        this.criticalView = [
            {
                "id":                "businessUnit",
                "elementType":       "input",
                "displayLabelID":    "BUSINESS_UNIT",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "businessUnit",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "BUSINESS_UNIT"
            },
            {
                "id":                "ratingMonth",
                "elementType":       "input",
                "displayLabelID":    "MONTH",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "ratingMonth",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "MONTH"
            },
            {
                "id":                "ratingYear",
                "elementType":       "input",
                "displayLabelID":    "YEAR",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "ratingYear",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "YEAR"
            },
            {
                "id":                "riActivity",
                "elementType":       "input",
                "displayLabelID":    "DELIVERY_ACTIVITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "riActivity",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "DELIVERY_ACTIVITY"
            },
            {
                "id":                "riQualityActivity",
                "elementType":       "input",
                "displayLabelID":    "QUALITY_ACTIVITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "riQualityActivity",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "QUALITY_ACTIVITY"
            },
            {
                "id":                "poActivity",
                "elementType":       "input",
                "displayLabelID":    "PO_ACTIVITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "poActivity",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "PO_ACTIVITY"
            },
            {
                "id":                "ncActivity",
                "elementType":       "input",
                "displayLabelID":    "NC_ACTIVITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "ncActivity",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "NC_ACTIVITY"
            }
        ];

        this.ratingSummary = [
            {

                "id":                "overall1Month",
                "elementType":       "input",
                "displayLabelID":    "OVERALL_1_MONTH",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "overall1Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "OVERALL_1_MONTH"
            },
            {
                "id":                "delivery1Month",
                "elementType":       "input",
                "displayLabelID":    "DELIVERY_1_MONTH",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "delivery1Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "DELIVERY_1_MONTH"
            },
            {
                "id":                "quality1Month",
                "elementType":       "input",
                "displayLabelID":    "QUALITY_1_MONTH",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "quality1Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "QUALITY_1_MONTH"
            },
            {
                "id":                "overall3Month",
                "elementType":       "input",
                "displayLabelID":    "OVERALL_3_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "overall3Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "OVERALL_3_MONTH"
            },
            {
                "id":                "delivery3Month",
                "elementType":       "input",
                "displayLabelID":    "DELIVERY_3_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "delivery3Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "DELIVERY_3_MONTH"
            },
            {
                "id":                "quality3Month",
                "elementType":       "input",
                "displayLabelID":    "QUALITY_3_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "quality3Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "QUALITY__3_MONTH"
            },
            {
                "id":                "overall6Month",
                "elementType":       "input",
                "displayLabelID":    "OVERALL_6_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "overall6Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "OVERALL_6_MONTH"
            },
            {
                "id":                "delivery6Month",
                "elementType":       "input",
                "displayLabelID":    "DELIVERY_6_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "delivery6Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "DELIVERY_6_MONTH"
            },
            {
                "id":                "quality6Month",
                "elementType":       "input",
                "displayLabelID":    "QUALITY_6_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "quality6Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "QUALITY_6_MONTH"
            },
            {
                "id":                "overall12Month",
                "elementType":       "input",
                "displayLabelID":    "OVERALL_12_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "overall12Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "OVERALL_12_MONTH"
            },
            {
                "id":                "delivery12Month",
                "elementType":       "input",
                "displayLabelID":    "DELIVERY_12_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "delivery12Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "DELIVERY_12_MONTH"
            },
            {
                "id":                "quality12Month",
                "elementType":       "input",
                "displayLabelID":    "QUALITY_12_MONTH_AVG",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.currentRating,
                "bindValue":         "quality12Month",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "QUALITY_12_MONTH"
            }
        ];
        this.ratingGoals = [
            {
                "id":                "VNumberGoal",
                "elementType":       "number",
                "displayLabelID":    "NUMERIC",
                "integerLen":        10,
                "floatLen":          2,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.orignalSmRecord,
                "bindValue":         "vnumberGoal",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "NUMERIC"
            },
            {
                "id":                "VPercentGoal",
                "elementType":       "number",
                "displayLabelID":    "PCT_IMPROVEMENT",
                "integerLen":        10,
                "floatLen":          2,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.orignalSmRecord,
                "bindValue":         "vpercentGoal",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "PERCENTAGE_IMPROVEMENT"
            }
    ];
        if (this.isFromSupplierCategoryUIConfig && this.supplierCategoryDomain) {
            [ ...this.criticalView,
                ...this.ratingSummary,
                ...this.ratingGoals
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.supplierCategoryDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    dataModified(): void {
        this.domain.dataEdited = true;
    }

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
                "screenName":   'smCurrentRating',
                "typeCode":     srCategory,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                // TODO: Fix hlog usage - $log.info("loadUILayout received: ", result);
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.ratingSummary, uiLayoutObj.ratingGoals, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView, this.ratingSummary, this.ratingGoals, this.adminDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.ratingSummary) {
                            this.ratingSummary = uiLayoutUtils.mergeUiLayout(uiLayoutObj.ratingSummary, this.ratingSummary, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.ratingGoals) {
                            this.ratingGoals = uiLayoutUtils.mergeUiLayout(uiLayoutObj.ratingGoals, this.ratingGoals, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    this.defaultUiFields();
                    // TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName + " type:" + srCategory);
                    if (result && result.message) {
                        // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals);
                let combinedArrayOfAllSection = [ this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.enableDisableField();
                if (this.smRecord) {
                    if ((this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW')) {
                        this.setScreenViewOnly();
                    }
                }
                this.drawAsterisks();
                this.applyMenuItemAccess();
                if ( this.smCurrentRatingViewOnly ) {
                    this.setScreenViewOnly();
                }
                if (this.isFromSupplierCategoryUIConfig) {
                    this.setScreenViewOnly();
                    this.uiConfigSetup();
                } else {
                    let params1 = {
                        "supplier":     this.domain.currentSupplierNumber,
                        "siteCode":     this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() : null,
                        "businessUnit": this.domain.supplierBusinessUnit
                    };
                    this.loadCustomElementsData(params1, true);
                }
                // this.updateViews();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);

            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.ratingSummary.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.ratingGoals.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    getSrSetupAndSaveConfiguration(categoryInfo): void {
        this.getSrSetupRecord(categoryInfo).then(data => {
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory = data;
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.saveConfiguration();
        });
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        this.updateRecordsToElementsRelation();
        let srCategory = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory');
        let typeRev = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev');

        let criticalView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.criticalView, true);
        let ratingSummary: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.ratingSummary, true);
        let ratingGoals: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.ratingGoals, true);
        let adminDrawerView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);

        let uiLayout = { "criticalView": criticalView, "ratingSummary": ratingSummary, "ratingGoals": ratingGoals, "adminDrawerView": adminDrawerView };
        let uiLayoutString: string = JSON.stringify(uiLayout);  //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     srCategory,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        // TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                this.showWarningMessage(this.warningMessage);
            }
        });
    }

    enableDisableField (): void {
        // Do nothing for this screen
    }

    drawAsterisks (): void {
        // Do nothing for this screen
    }

    loadSMCurrentRatingData(): void {
        this.currentRating = {};
        this.loadUILayout();
        if (!this.isFromSupplierCategoryUIConfig && this.suppliermasterSelectedRow) {
            this.loadCurrentRatings();
        }
    }

    loadCurrentRatings(): void {
        let params = {
            "loginId":                  this.userData.loginId,
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() : null,
            "businessUnit":             this.domain.supplierBusinessUnit,
            "masterBusinessUnit":       this.userData.masterBusinessUnit,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
        };
        // TODO this is not the correct manageSupplierBySiteCode. Should come from supplierBusinessUnit, not user
        this.currentRating = {};
        this.smCurrentRatingService.getCurrentRating(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    if (data.message.indexOf("exception") >= 0) {
                        this.warningMessage = data.message;
                    } else {
                        this.warningMessage = this.vari[0][data.message];
                    }
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    showModal("#warningMess");
                } else {
                    this.currentRating = data;
                    // this.assignViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals);
                    this.loadGVendor();
                }
            });
    }

    clickedOk(): void {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly(): void {
        this.smCurrentRatingViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
    }

    loadGVendor(): void {
        let gVendorRequestDto: GVendorRequestDTO = {
            "vnumber":      this.domain.currentSupplierNumber,
            "businessUnit": this.domain.supplierBusinessUnit
        };
        this.smCurrentRatingService.getGVendor(gVendorRequestDto)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#warningMess');
                } else {
                    this.orignalSmRecord = data;               
                    this.loadUILayout();
                    // this.assignViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals);
                }
            });
    }

    cancelClick(): void {
        this.loadCurrentRatings();
        this.domain.dataEdited = false;
    }

    saveData(acceptWarning?: boolean): void {
        if (this.validateRequiredField()) {
            let smRecordParms: SmCreateOrUpdateRequestDTO = {
                "srCategory":               this.orignalSmRecord.srCategory,
                "vnumber":                  this.orignalSmRecord.vnumber,
                "vname":                    this.orignalSmRecord.vname,
                "vstatus":                  this.orignalSmRecord.vstatus,
                "mrp_Status":               this.orignalSmRecord.mrp_Status,
                "parentVNumber":            this.orignalSmRecord.parentVNumber,
                "poYrToDateAmt":            this.orignalSmRecord.poYrToDateAmt,
                "prevsYrPoTotalAmt":        this.orignalSmRecord.prevsYrPoTotalAmt,
                "subtierType":              this.orignalSmRecord.subtierType,
                "appliesToFracas":          this.orignalSmRecord.appliesToFracas,
                "toolMfgOnly":              this.orignalSmRecord.toolMfgOnly,
                "isSmUpdating":             "T",
                "isSmCreating":             "F",
                "isCommentsRevised":        "F",
                "supplierMtsn":             this.orignalSmRecord.supplierMtsn ? this.orignalSmRecord.supplierMtsn : 0,
                "attachmentGrp":            this.orignalSmRecord.attachmentGrp ? this.orignalSmRecord.attachmentGrp : 0,
                "vtype":                    this.orignalSmRecord.vtype,
                "pymntYrToDateAmt":         this.orignalSmRecord.paymentYearToDate,
                "businessUnit":             this.orignalSmRecord.businessUnit,
                "fromHost":                 this.orignalSmRecord.fromHost,
                "rstatus":                  this.orignalSmRecord.rstatus,
                "supplierStatus":           this.orignalSmRecord.supplierStatus,
                "comments":                 this.orignalSmRecord.comments,
                "vpercentGoal":             this.orignalSmRecord.vpercentGoal,
                "vnumberGoal":              this.orignalSmRecord.vnumberGoal,
                "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false,
                "defaultSiteCode":          this.userData.businessUnitObj.defaultSiteCode,
                "acceptWarning":            acceptWarning,
                "calibrationSupplier":      this.orignalSmRecord.calibrationSupplier,
                "suppressEscalationEmail":  this.orignalSmRecord.suppressEscalationEmail
            };

            this.smCurrentRatingService.saveSmGeneral(smRecordParms)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    let message = data.message;
                    if (message) {
                        if (data.validationFailed) {
                            this.handleValidationErrors(message);
                        } else {
                            this.showMessageBox(message, "Ok");
                        }
                    } else {
                        let params1 = {
                            "supplier": this.domain.currentSupplierNumber,
                            "siteCode": this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() : null,
                        };
                        this.saveCustomElementsData(params1, true).then(() => {
                            this.loadCurrentRatings();
                            this.domain.dataEdited = false;
                        });
                    }
                });
        }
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

    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection = [ this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.criticalView, this.ratingSummary, this.adminDrawerView, this.ratingGoals ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSMCurrentRating.bind(this));
    }

    updateSrCategoryUiConfig(): void {
        this.supplierCategoryDomain.dataModified();
        this.supplierCategoryDomain.setOriginalSrCategorySpecificData(this.supplierCategoryDomain.srCategorySpecificData);
    }

    setTypeCodes(): void {

    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo ?: StateTransitionInfo ): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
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
                                        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                                            this.domain.dataEdited = false;
                                            this.domain.isCreating = false;
                                            this.cancelClick();
                                            this.router.navigate([this.navigationService.getRouteForState(this.goingToStateWithoutSaving)]);
                                        });
                                    }
                                }
                            });
                            return false;
                        break;
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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

    /**Validate required fields */
    validateRequiredField(): boolean {
        let isValid: boolean = true;

        this.criticalView.forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        this.ratingGoals.forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        this.ratingSummary.forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        if (!isValid) {
            this.showMessageBox('ENTER_REQUIRED_FIELDS', MESSAGE_DIALOG_BOX.OK);
        }

        return isValid;
    }
}// Missing CommonModule export

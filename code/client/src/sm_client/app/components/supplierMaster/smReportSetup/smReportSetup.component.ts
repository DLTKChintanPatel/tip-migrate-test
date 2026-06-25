import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ChangeDetectionStrategy, viewChild, viewChildren, effect, signal } from "@angular/core";
import * as lodash from 'lodash';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmReportSetupService } from "./smReportSetup.svc";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipQaUiElement } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableComponent, TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common//dataservice/dto/saveLayoutRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { VendorReportSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto//vendorReportSetupRequestDTO.model";
import { VendorReportSetupSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto//vendorReportSetupSaveRequestDTO.model";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { SupplierCategoryDomain } from "../../supplierCategory/supplierCategory.domain";
import { VendorReportSetupResponseDTO } from "src/sm_client/app/common/dataservice/dto/vendorReportSetupResponseDTO.model";
import { SrPwadmin } from "src/sm_client/app/common/dataservice/domain/srPwadmin.model";
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiSignalComponent } from "../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

export interface VendorReportSetupResponseDTOExtended extends VendorReportSetupResponseDTO {
    defaultInternalContact2?: string,
    defaultInternalContact1?: string,
    RStatus?: string,
    smStatus?: string
    alertUseRateOptions?: any,
    isSmUpdating?: string,
    isSmCreating?: string,
    isCommentsRevised?: string
}

@Component({
    selector: 'sm-report-setup',
    templateUrl: './smReportSetup.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipUiSortableComponent,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        DataSegmentFindFormComponent,
        LoginIdFindFormComponent
    ]
})
export class SmReportSetupComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smRecord: VendorReportSetupResponseDTOExtended;
    lookUp: any;
    smReportSetupData: any;
    smPwadmin: SrPwadmin;
    lookupCodes: any;
    criticalView = signal<TipQaUiElement[]>([]);
    targetView = signal<TipQaUiElement[]>([]);
    printView = signal<TipQaUiElement[]>([]);
    destinationView = signal<TipQaUiElement[]>([]);
    ratingAlertView = signal<TipQaUiElement[]>([]);
    standardView = signal<TipQaUiElement[]>([]);
    receiving: boolean;
    updating: boolean;
    sortableOptionsSMDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionTargetView: TipUiSortableOptions;
    sortableOptionPrintView: TipUiSortableOptions;
    sortableOptionDestinationView: TipUiSortableOptions;
    sortableOptionsRatingAlertView: TipUiSortableOptions;
    setReportViewOnly: boolean;
    goingToStateWithoutSaving: string;
    stateName: string;
    internalUser: boolean;
    userCanEdit: boolean;

    dataSegmentFindFormViewChild = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormViewChild = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);
    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);
    adminUiDrawer = viewChild.required<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);


    performClickOk: (warningMess?: string) => void;
    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public notificationService: NotificationService, public supplierCategoryDomain: SupplierCategoryDomain, public supplierMasterService: SupplierMasterService, public smReportSetupService: SmReportSetupService, router: Router) {
        super('smReportSetup', domain, tipSharedService, notificationService, supplierMasterService, router);
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();

        effect(() => {
            const element = this.dataSegmentFindFormViewChild();
            if (element) {
                this.dataSegmentFindForm.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.loginIdFindFormViewChild();
            if (element) {
                this.loginIdFindForm.componentSetter(element);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.isFromSupplierCategoryUIConfig.set(false);
        if (this.stateName.includes('suppliercategoryuiconfig')) {
            this.isFromSupplierCategoryUIConfig.set(true);
            this.supplierCategoryDomain.isFromSuppplierUiConfig = true;
            this.domain.clear();
            this.smRecord = {};
            this.domain.setSupplierReadOnly(true);
            this.setScreenViewOnly();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.setLanguageFromUiConfiguration();
        }
        this.userData = this.angularDataService.getUser().getUserData();
        this.activateBySiteCode.set(this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false);
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        let self = this;

        if (!this.domain.accessMap.tsReportSetup7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.lang().NOT_AUTHORIZED;
            this.navigate(['/error'], { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsReportSetup7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.setReportViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || this.domain.getSupplierBusinessUnit() != this.userData.businessUnit);
        this.lookupCodes = {};

        this.activate();
        this.initUISortingOptions();
        this.loadSMReportSetupData();

        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
                self.populateCodes();
            });
        } else {
            this.populateCodes();
        }

        if (this.domain.currentSupplierNumber && this.domain.supplierBusinessUnit && this.domain.currentSiteCode) {
            this.getReportSetup();
        } else if (!this.isFromSupplierCategoryUIConfig()) {
            if (this.activateBySiteCode() && !this.domain.currentSiteCode) {
                this.warningMessage = this.lang().PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING;
                this.performClickOk = this.navToAddressTab;
                showModal('#warningMess');
            } else {
                this.emptySiteInfo();
                this.setDefaultValues();
                this.updateOrCreate();
            }
        }

        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rStatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.setReportViewOnly = !self.userCanEdit;
                if ( self.setReportViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            }
            this.getReportSetup();
        });

        this.subscribeToEventQueueService(this.domain, "SITE_CODE_CHANGED", () => {
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rStatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.setReportViewOnly = !self.userCanEdit;
                if ( self.setReportViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            }
            this.getReportSetup();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_SAVE", () => {
            self.saveData();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_CANCEL", () => {
            self.activate();
            self.getReportSetup();
        });

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "SR_CATEGORY_UI_CONFIG_LOADED", (event) => {
            let categoryInfo = event.payload;
            if (categoryInfo) {
                this.getSrSetupAndSaveConfiguration(categoryInfo);
            } else {
                this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
                this.loadUILayout();
                // Trigger UI update for OnPush
                this.refreshDataSource.update(v => v + 1);
            }
        });

        this.subscribeToEventQueueService(this.supplierCategoryDomain, "CANCEL_SR_CATEGORY_UI_CONFIG_CHANGES", () => {
            this.domain.clear();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.loadUILayout();
            // Trigger UI update for OnPush
            this.refreshDataSource.update(v => v + 1);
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
            this.adminUiDrawer().handleAdminUIPaneOpenClose("SMReportSetupParentId", false);
        }
        
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "supplierCategoryDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    activate(): void {
        super.activate();
        this.userData = this.angularDataService.getUser().getUserData();
        this.lookUp = {};
        this.smRecord = {};
        this.smReportSetupData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getSmPwadmin();
    }

    getReportSetup(): void {
        let vendorReportSetupRequestDTO: VendorReportSetupRequestDTO = {
            "businessUnit":             this.domain.supplierBusinessUnit,
            "siteCode":                 this.domain.currentSiteCode,
            "supplierNumber":           this.domain.currentSupplierNumber,
            "rStatus":                  "A",
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
        };
        let self = this;
        this.smReportSetupService.getReportSetupRecord(vendorReportSetupRequestDTO)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = self.lang()[data.message];
                    this.showWarningMessage(this.warningMessage);
                } else {
                    this.smRecord = data;
                    this.updateOrCreate();
                    this.smRecord.isCommentsRevised = "F";
                    this.lookupCodes.alertUseRate = this.smRecord.alertUseRate;
                    this.populateCodes();
                    this.loadUILayout();
                    // Trigger UI update for OnPush (same pattern as Address tab save)
                    this.refreshDataSource.update(v => v + 1);
                }
            });
    }

    updateOrCreate(): void {
        if ( this.smRecord && !this.isFromSupplierCategoryUIConfig() ) {
            this.populateCodes();
            if (this.smRecord.gvendorReportSetupPk > 0) {
                this.smRecord.isSmUpdating = "T";
                this.smRecord.isSmCreating = "F";
            } else {
                this.smRecord.isSmUpdating = "F";
                this.smRecord.isSmCreating = "T";
                this.setDefaultValues();
            }
        }
    }

    updateSMReportSetup(): void {
        console.log('updateSMReportSetup');
        this.updateCustomElementValidations();
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let targetView = uiLayoutUtils.getViewWithoutDataSources(this.targetView(), true);
        let printView = uiLayoutUtils.getViewWithoutDataSources(this.printView(), true);
        let destinationView = uiLayoutUtils.getViewWithoutDataSources(this.destinationView(), true);
        let ratingAlertView = uiLayoutUtils.getViewWithoutDataSources(this.ratingAlertView(), true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView(), true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true)

        let uiLayout = {
            "criticalView":    criticalView,
            "adminDrawerView": adminDrawerView,
            "targetView":      targetView,
            "printView":       printView,
            "destinationView": destinationView,
            "ratingAlertView": ratingAlertView,
            "standardView":    standardView
        };
        let uiLayoutString = JSON.stringify(uiLayout);
        this.supplierCategoryDomain.generalUILayout = uiLayoutString;
        this.supplierCategoryDomain.generalUILayoutChanged = true;
        this.supplierCategoryDomain.dataModified();
        this.supplierCategoryDomain.setOriginalSrCategorySpecificData(this.supplierCategoryDomain.srCategorySpecificData);
    }

    getSortableOptionsProperties(viewName: string): TipUiSortableOptions {
        return {
            "receive":     () => {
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
                    this.updateSMReportSetup();
                }
                this.updating = false;
            }
        };
    }

    ///** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
        this.sortableOptionsSMDrawer = this.getSortableOptionsProperties("adminDrawerView");
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties("criticalView");
        this.sortableOptionTargetView = this.getSortableOptionsProperties("targetView");
        this.sortableOptionPrintView = this.getSortableOptionsProperties("printView");
        this.sortableOptionDestinationView = this.getSortableOptionsProperties("destinationView");
        this.sortableOptionsRatingAlertView = this.getSortableOptionsProperties("ratingAlertView");
        if (this.userData.isWebAdmin == false
            || this.isFromSupplierCategoryUIConfig() == false
            || (this.supplierCategoryDomain && this.supplierCategoryDomain.isSrSetupReadOnly)) {
            this.sortableOptionsSMDrawer = {
                "disabled": true};
            this.sortableOptionsCriticalView = {
                "disabled": true};
            this.sortableOptionTargetView = {
                "disabled": true};
            this.sortableOptionPrintView = {
                "disabled": true};
            this.sortableOptionDestinationView = {
                "disabled": true};
            this.sortableOptionsRatingAlertView = {
                "disabled": true};
        }
    }

    assignViewDataSources(criticalView: TipQaUiElement[], adminDrawerView: TipQaUiElement[], targetView: TipQaUiElement[], 
        printView: TipQaUiElement[], destinationView: TipQaUiElement[], ratingAlertView: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(targetView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(printView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(destinationView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(ratingAlertView);
    }

    populateCodes(): void {
        this.lookupCodes.alertUseRateOptions = [
            { "id": "O01", "name": this.lang().OVERALL_1_MONTH },
            { "id": "O03", "name": this.lang().OVERALL_3_MONTH },
            { "id": "O06", "name": this.lang().OVERALL_6_MONTH },
            { "id": "O12", "name": this.lang().OVERALL_12_MONTH },
            { "id": "Q01", "name": this.lang().QUALITY_1_MONTH },
            { "id": "Q03", "name": this.lang().QUALITY_3_MONTH },
            { "id": "Q06", "name": this.lang().QUALITY_6_MONTH },
            { "id": "Q12", "name": this.lang().QUALITY_12_MONTH },
            { "id": "D01", "name": this.lang().DELIVERY_1_MONTH },
            { "id": "D03", "name": this.lang().DELIVERY_3_MONTH },
            { "id": "D06", "name": this.lang().DELIVERY_6_MONTH },
            { "id": "D12", "name": this.lang().DELIVERY_12_MONTH }
        ];
        this.smRecord.alertUseRateOptions = [
            { "id": "O01", "name": this.lang().OVERALL_1_MONTH },
            { "id": "O03", "name": this.lang().OVERALL_3_MONTH },
            { "id": "O06", "name": this.lang().OVERALL_6_MONTH },
            { "id": "O12", "name": this.lang().OVERALL_12_MONTH },
            { "id": "Q01", "name": this.lang().QUALITY_1_MONTH },
            { "id": "Q03", "name": this.lang().QUALITY_3_MONTH },
            { "id": "Q06", "name": this.lang().QUALITY_6_MONTH },
            { "id": "Q12", "name": this.lang().QUALITY_12_MONTH },
            { "id": "D01", "name": this.lang().DELIVERY_1_MONTH },
            { "id": "D03", "name": this.lang().DELIVERY_3_MONTH },
            { "id": "D06", "name": this.lang().DELIVERY_6_MONTH },
            { "id": "D12", "name": this.lang().DELIVERY_12_MONTH }
        ];
    }

    defaultUiFields(): void {
        this.adminDrawerView.set([]);
        this.criticalView.set([
            {
                "id":                "vqualFirst",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "FIRST_NAME",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "vqualFirst",
                "maxlength":         20,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "FIRST_NAME"
            },
            {
                "id":                "vqualLast",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "LAST_NAME",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "vqualLast",
                "maxlength":         30,
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "LAST_NAME"
            },
            {
                "id":                "vqualEmail",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "EMAIL",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "vqualEmail",
                "maxlength":         100,
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "EMAIL_ADDRESS"
            }
    ]);
        this.targetView.set([
            {
                "id":                "dlvrPrfmTrgt",
                "elementType":       "number",
                "displayLabelID":    "DELIVERY_PERFORMANCE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         10,
                "dataSource":    this.smRecord,
                "bindValue":         "dlvrPrfmTrgt",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "TARGET_DELIVERY_PERFORMANCE"
            },
            {
                "id":                "qltyPrfmTrgt",
                "elementType":       "number",
                "displayLabelID":    "QUALITY_PERFORMANCE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         10,
                "dataSource":    this.smRecord,
                "bindValue":         "qltyPrfmTrgt",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "TARGET_QUALITY_PERFORMANCE"
            }
    ]);
        this.printView.set([
            {
                "id":                "letterGroup",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "PRINT_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "letterGroup",
                "maxlength":         3,
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "PRINT_GROUP"
            }
    ]);
        this.destinationView.set([
            {
                "id":                "destByPrinter",
                "elementType":       "checkbox",
                "displayLabelID":    "PRINTER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSource":    this.smRecord,
                "ngChangeEvent": this.destinationPrinterModified.bind(this),
                "bindValue":         "destByPrinter",
                "helpdoc_key":       "PRINTER"
            },
            {
                "id":                "destByEmail",
                "elementType":       "checkbox",
                "displayLabelID":    "EMAIL",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSource":    this.smRecord,
                "ngChangeEvent": this.destinationEmailModified.bind(this),
                "bindValue":         "destByEmail",
                "helpdoc_key":       "EMAIL_ADDRESS"
            }
    ]);
        this.ratingAlertView.set([
            {
                "id":                "useAlertRating",
                "elementType":       "checkbox",
                "displayLabelID":    "OVERWRITE_DEFAULT_RATING_ALERT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "useAlertRating",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "RATING_ALERT_NOTIFICATION"
            },
            {
                "id":                "ratingAlertUser",
                "elementType":       "mixedcasesearchableinput",
                "displayLabelID":    "EMAIL_LOGIN",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":    this.smRecord,
                "bindValue":         "ratingAlertUser",
                "maxlength":         8,
                "ngChangeEvent": this.dataModified.bind(this),
                "ngClickEvent":  this.openLoginIdFind.bind(this),
                "helpdoc_key":       "RATING_ALERT_NOTIFICATION"
            },
            {
                "id":                "alertUseRate",
                "elementType":       "dropdownOper",
                "displayLabelID":    "NOTIFICATION_RATING",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "bindValue":         "alertUseRate",
                "dataSource":    this.smRecord,
                "dropdownselection": "alertUseRateOptions",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "RATING_ALERT_NOTIFICATION"
            },
            {
                "id":                "alertRatingPercnt",
                "elementType":       "number",
                "displayLabelID":    "SEND_RATING_ALERT_NOTIFICATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "maxlength":         10,
                "dataSource":    this.smRecord,
                "bindValue":         "alertRatingPercnt",
                "ngChangeEvent": this.dataModified.bind(this),
                "helpdoc_key":       "RATING_ALERT_NOTIFICATION"
            }
        ]);
        this.standardView.set([]);
        if (this.isFromSupplierCategoryUIConfig() && this.supplierCategoryDomain) {
            [ ...this.criticalView(),
                ...this.targetView(),
                ...this.printView(),
                ...this.destinationView(),
                ...this.ratingAlertView()
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.supplierCategoryDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    destinationPrinterModified(): void {
        if (this.smRecord.destByPrinter == 'T') {
            this.smRecord.destByEmail = 'F';
        } else {
            this.smRecord.destByPrinter = 'T';
        }

        this.domain.dataEdited = true;
    }

    destinationEmailModified(): void {
        if (this.smRecord.destByEmail == 'T') {
            this.smRecord.destByPrinter = 'F';
        } else {
            this.smRecord.destByEmail = 'T';
        }

        this.domain.dataEdited = true;
    }

    dataModified(): void {
        this.domain.dataEdited = true;
    }

    loadSMReportSetupData(): void {
        this.bindDataToScreen();
    }

    ///** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen(): void {
        this.loadUILayout();
    }

    navigateToReportSetup(params: any) {
        this.navigate(['/app/suppliermaster/smreportsetup'], params);
    }

    saveData(): void {
        var self = this;
        if (this.validateRequiredField()) {
            ///this.smRecord.alertUseRate = this.lookupCodes.alertUseRate;
            if (this.smRecord.vqualEmail && !/^[^\s@]+(@[^\s@]+\.[^\s@]{2,}[\s]{1,2}[^\s@]+)*@[^\s@]+\.[^\s@]{2,}$/.test(this.smRecord.vqualEmail)) {
                self.warningMessage = self.getVariMessage(this.lang().PLEASE_ENTER_A_VALID_EMAIL);
                this.showWarningMessage(self.warningMessage);
                return;
            }
            this.smRecord.businessUnit = this.smRecord.businessUnit ? this.smRecord.businessUnit : this.domain.getSupplierBusinessUnit();
            let smRecordParams: VendorReportSetupSaveRequestDTO = lodash.cloneDeep(this.smRecord);
            smRecordParams.supplier = this.domain.getCurrentSupplierNumber();
            smRecordParams.siteCode = this.activateBySiteCode() == true ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode;
            smRecordParams.rstatus = 'A';
            this.smReportSetupService.saveReportSetupRecord(smRecordParams)
                .subscribe(data => {
                    let message = data.message;
                    if (message) {
                        self.warningMessage = self.getVariMessage(message);
                        this.showWarningMessage(this.warningMessage);
                    } else {
                        this.saveCustomElementsData(data.smRecord, false).then(() => {
                            self.smRecord = data.smRecord;
                            self.updateOrCreate();
                            self.eraseRedBorders();
                            this.domain.dataEdited = false;
                            self.assignViewDataSources(this.criticalView(), this.adminDrawerView(), this.targetView(), this.printView(), this.destinationView(), this.ratingAlertView());
                            // this.getSrSetupRecord(this.smRecord).then(data => {
                            //     this.domain.setSrSetup(data);
                            this.loadUILayout();
                            // Trigger UI update for OnPush after save (same pattern as Address tab)
                            this.refreshDataSource.update(v => v + 1);
                            // });
                        });
                    }
                });
        } else {
            this.drawRedBorders();
        }
    }

    ///**Set scrren in view only mode */
    setScreenViewOnly(): void {
        this.setReportViewOnly = true;
        let combinedArrayOfAllSection = [ this.criticalView(), this.standardView(), this.adminDrawerView(), this.targetView(), this.printView(), this.destinationView(), this.ratingAlertView() ];
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
    }

    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection = [ this.criticalView(), this.standardView(), this.adminDrawerView(), this.targetView(), this.printView(), this.destinationView(), this.ratingAlertView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.criticalView(), this.standardView(), this.adminDrawerView(), this.targetView(), this.printView(), this.destinationView(), this.ratingAlertView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSMReportSetup.bind(this));
    }

    setTypeCodes(): void {
        // let self = this;
        // if (self.lookUpUIElementById) {
        //     self.lookUpUIElementById.supplierType.validationType = self.supplierCategoryDomain.srCategorySpecificData.supplierCategory.vendorTypeValidate;
        // }
    }

    updateSrCategoryUiConfig(scope): void {
        let self = scope;
        self.supplierCategoryDomain.dataModified();
        self.supplierCategoryDomain.setOriginalSrCategorySpecificData(self.supplierCategoryDomain.srCategorySpecificData);
    }

    ///**Validate required fields */
    validateRequiredField(): boolean {
        let isValid = true;
        if (this.smRecord.useAlertRating == "T") {
            if (!this.smRecord.ratingAlertUser || !this.smRecord.alertRatingPercnt) {
                isValid = false;
                this.lookUpUIElementById.get("ratingAlertUser").isRequired = true;
                this.lookUpUIElementById.get("alertRatingPercnt").isRequired = true;
            }
        } else {
            this.lookUpUIElementById.get("ratingAlertUser").isRequired = false;
            this.lookUpUIElementById.get("alertRatingPercnt").isRequired = false;
        }
        if ( !this.smRecord.alertUseRate ) {
            isValid = false;
            this.lookUpUIElementById.get("alertUseRate").isRequired = true;
        }

        this.criticalView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        this.targetView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        this.printView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        this.ratingAlertView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        this.destinationView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        this.standardView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        if (!isValid) {
            this.warningMessage = this.lang()['ENTER_REQUIRED_FIELDS'];
            this.showWarningMessage(this.warningMessage);
        }

        return isValid;
    }

    ///**Draw red borders around required fields. */
    drawRedBorders(): void {
        if (this.lookUpUIElementById.get("alertUseRate").isRequired && !this.lookupCodes.alertUseRate) {
            this.lookUpUIElementById.get("alertUseRate").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("alertUseRate").drawRedBorder = false;
        }
        if (this.lookUpUIElementById.get("ratingAlertUser").isRequired && !this.smRecord.ratingAlertUser) {
            this.lookUpUIElementById.get("ratingAlertUser").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("ratingAlertUser").drawRedBorder = false;
        }
        if (this.lookUpUIElementById.get("alertRatingPercnt").isRequired && !this.smRecord.alertRatingPercnt) {
            this.lookUpUIElementById.get("alertRatingPercnt").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("alertRatingPercnt").drawRedBorder = false;
        }
    }

    ///**Draw red borders around required fields. */
    eraseRedBorders(): void {
        this.lookUpUIElementById.get("alertUseRate").drawRedBorder = false;
        this.lookUpUIElementById.get("alertRatingPercnt").drawRedBorder = false;
        this.lookUpUIElementById.get("ratingAlertUser").drawRedBorder = false;
    }

    ///**Draw red asterisk after field label */
    drawAsterisks(): void {

    }

    ///** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(): Promise<any> {
        let srCategory = this.isFromSupplierCategoryUIConfig() ?
            lodash.get( this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory') : this.domain.srSetup.srCategory;
        let typeRev = this.isFromSupplierCategoryUIConfig() ?
            lodash.get( this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev') : this.domain.srSetup.srCategoryRev;
        if (this.supplierCategoryDomain && this.supplierCategoryDomain.isCategoryCreating) {
            srCategory = "";
            typeRev = 0;
        }

        this.defaultUiFields();
        return this.loadCustomElements().then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   'smReportSetup',
                "typeCode":     srCategory,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.targetView, uiLayoutObj.printView, uiLayoutObj.destinationView, uiLayoutObj.ratingAlertView, uiLayoutObj.standardView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.targetView(), this.printView(), this.destinationView(), this.ratingAlertView(), this.standardView(), this.adminDrawerView() ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.targetView) {
                            this.targetView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.targetView, this.targetView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.printView) {
                            this.printView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.printView, this.printView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.destinationView) {
                            this.destinationView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.destinationView, this.destinationView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.ratingAlertView) {
                            this.ratingAlertView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.ratingAlertView, this.ratingAlertView(), allSavedElements, allDefaultElements));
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
                this.assignViewDataSources(this.criticalView(), this.adminDrawerView(), this.targetView(), this.printView(), this.destinationView(), this.ratingAlertView());
                let combinedArrayOfAllSection = [ this.criticalView(), this.adminDrawerView(), this.targetView(), this.printView(), this.destinationView(), this.ratingAlertView() ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.enableDisableField();
                if (this.smRecord) {
                    if ((this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW')) {
                        this.setScreenViewOnly();
                    }
                }
                this.drawAsterisks();
                this.applyMenuItemAccess();
                if ( this.setReportViewOnly ) {
                    this.setScreenViewOnly();
                }
                if (this.isFromSupplierCategoryUIConfig()) {
                    this.setScreenViewOnly();
                    this.uiConfigSetup();
                } else {
                    this.loadCustomElementsData(this.smRecord, false);
                }
                this.updateViews();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                this.refreshDataSource.update(v => v + 1);
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.targetView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.printView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.destinationView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.ratingAlertView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    getSrSetupAndSaveConfiguration(categoryInfo): void {
        this.getSrSetupRecord(categoryInfo).then(data => {
            this.supplierCategoryDomain.srCategorySpecificData.supplierCategory = data;
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.saveConfiguration();
            // Trigger UI update for OnPush after loading SR setup
            this.refreshDataSource.update(v => v + 1);
        });
    }

    ///** Save UI layout configuration into the database */
    saveConfiguration(): void {
        this.updateRecordsToElementsRelation();
        let srCategory = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategory');
        let typeRev = lodash.get(this.supplierCategoryDomain, 'srCategorySpecificData.supplierCategory.srCategoryRev');

        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let targetView = uiLayoutUtils.getViewWithoutDataSources(this.targetView(), true);
        let printView = uiLayoutUtils.getViewWithoutDataSources(this.printView(), true);
        let destinationView = uiLayoutUtils.getViewWithoutDataSources(this.destinationView(), true);
        let ratingAlertView = uiLayoutUtils.getViewWithoutDataSources(this.ratingAlertView(), true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView(), true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);

        let uiLayout = { "criticalView": criticalView, "targetView": targetView, "printView": printView, "destinationView": destinationView, "ratingAlertView": ratingAlertView, "standardView": standardView, "adminDrawerView": adminDrawerView };
        let uiLayoutString: string = JSON.stringify(uiLayout);  //Angular toJson strips out any $$ properties.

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
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                this.showWarningMessage(this.warningMessage);
            }
        });
    }

    enableDisableField(): void {
        // Do nothing for this screen
    }

    emptySiteInfo(): void {
        // reportsetupTab
        this.smRecord.supplier = this.domain.getCurrentSupplierNumber();
        this.smRecord.siteCode = '';
        this.smRecord.businessUnit = '';
        this.smRecord.vqualLast = '';
        this.smRecord.vqualLast = '';
        this.smRecord.vqualEmail = '';
        this.smRecord.dlvrPrfmTrgt = 0;
        this.smRecord.qltyPrfmTrgt = 0;
        this.smRecord.letterGroup = '';
        this.smRecord.ratingAlertUser = '';
        this.smRecord.alertUseRate = '';
        this.smRecord.alertRatingPercnt = 0;
        this.smRecord.useAlertRating = '';
        this.smRecord.gvendorReportSetupPk = 0;
    }

    setDefaultValues(): void {
        this.smRecord.businessUnit = this.userData.businessUnit;

        this.smRecord.RStatus = 'I';
        this.smRecord.destByPrinter = 'F';
        this.smRecord.destByEmail = 'T';
        this.smRecord.destByFax = 'F';
        this.smRecord.useAlertRating = 'F';

        ///private String letterGroup;
        ///private String ratingAlertUser;

        let params = {
            "businessUnit":     this.domain.supplierBusinessUnit,
            "supplierCategory": this.domain.currentSupplier.srCategory
        };
        this.supplierMasterService.getSrSetup(params).subscribe(data => {
            this.smRecord.defaultInternalContact1 = data.supplierCategory.defaultInternalContact1;
            this.smRecord.defaultInternalContact2 = data.supplierCategory.defaultInternalContact2;
            this.smRecord.alertUseRate = data.supplierCategory.alertUseRate;
            this.smRecord.ratingAlertUser = data.supplierCategory.ratingAlertUser;
            this.smRecord.dlvrPrfmTrgt = data.supplierCategory.gblDlvrPrfmTrgt;
            this.smRecord.qltyPrfmTrgt = data.supplierCategory.gblQltyPrfmTrgt;
            this.setHeaderInfo(this.smRecord);
        });
    }

    clearFields(): void {
        if (!this.isFromSupplierCategoryUIConfig()) {
            this.emptySiteInfo();
            this.setDefaultValues();
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
        }
    }

    updateViews(): void {
        this.assignViewDataSources(this.criticalView(), this.adminDrawerView(), this.targetView(), this.printView(), this.destinationView(), this.ratingAlertView());
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    openLoginIdFind(): void {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData: LoginIdFindFormEvent): void {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.smRecord.ratingAlertUser = selectedRowsData[0].loginId;
            this.dataModified();
            this.refreshDataSource.update(v => v + 1);
        }
    }

    clickedOk(): void {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        } else {
            showModal("#warningMess");
        }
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
                    if (this.isFromSupplierCategoryUIConfig() && !this.supplierCategoryDomain.saveDataDisable) {
                        this.showWarningMessage("SAVE_DATA_WARNING");
                        return false;
                    }
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (this.domain.dataEdited) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        doLogout = false;
                        let warningMessage = this.lang().WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                                            this.domain.dataEdited = false;
                                            this.domain.isCreating = false;
                                            this.navigate([this.goingToStateWithoutSaving]);
                                        });
                                    }
                                }
                            });
                            return false;
                        break;
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=",  transitionInfo.goingToState);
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
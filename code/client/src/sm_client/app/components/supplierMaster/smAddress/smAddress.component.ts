import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ChangeDetectionStrategy, viewChild, viewChildren, effect, signal } from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { GVendorSitesExt, SupplierListResultDTOExt, SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmAddressService } from "./smAddress.svc";
import { SiteDetailsCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/siteDetailsCreateOrUpdateRequestDTO.model";
import { GVendorSites } from "src/sm_client/app/common/dataservice/domain/gVendorSites.model";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { SiteDetailsRequestDTO } from "src/sm_client/app/common/dataservice/dto/siteDetailsRequestDTO.model";
import { BaseSupplierRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { SupplierCategoryDomain } from "../../supplierCategory/supplierCategory.domain";
import { INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { SiteDetailsReactivateRequestDTO } from "src/sm_client/app/common/dataservice/dto/siteDetailsReactivateRequestDTO.model";
import { SiteDetailsResultDTO } from "src/sm_client/app/common/dataservice/dto/siteDetailsResultDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { SrCategoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryRequestDTO.model";

@Component({
    templateUrl: './smAddress.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'sm-address',
    imports: [
        CommonModule,
        FormsModule,
        TipUiSortableComponent,
        TipAdminUiDrawerComponent,
        DataSegmentFindFormComponent,
        LoginIdFindFormComponent,
        TipInfoDrilldownComponent,
        TipQaUiSignalComponent
    ]
})
export class SmAddressComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    receiving: boolean;
    updating: boolean;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsSMDrawer: TipUiSortableOptions;
    criticalView = signal<TipQaUiElement[]>([]);
    viewlooker: TipQaUiElement[];
    addressEdited: boolean;
    addressIdx: number;
    addressList: SiteDetailsResultDTO[];
    goingToStateWithoutSaving: string;
    isSmAddressViewOnly: boolean;
    userCanEdit: boolean;
    stateName: string;
    loginIdFindFromData: string;
    smRecord: any;
    smAddressData: SupplierListResultDTOExt;
    adminUiDrawer = viewChild.required<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormViewChild = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownViewChild = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);
    dataSegmentFindFormViewChild = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    disableDelete: boolean;
    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);



    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public notificationService: NotificationService, public supplierCategoryDomain: SupplierCategoryDomain, public supplierMasterService: SupplierMasterService, public smAddressService: SmAddressService, router: Router) {
        super('smAddress', domain, tipSharedService, notificationService, supplierMasterService, router);

        effect(() => {
            const element = this.loginIdFindFormViewChild();
            if (element) {
                this.loginIdFindForm.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.infoDrillDownViewChild();
            if (element) {
                this.infoDrillDown.componentSetter(element);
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
            this.smRecord = {};
            this.domain.setSupplierReadOnly(true);
            this.setScreenViewOnly();
            this.domain.setSrSetup(this.supplierCategoryDomain.srCategorySpecificData.supplierCategory);
            this.setLanguageFromUiConfiguration();
        }

        if (!this.domain.accessMap.tsAddress7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.lang().NOT_AUTHORIZED;
            this.navigate(['/error'], { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsAddress7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }

        this.isSmAddressViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || this.isFromSupplierCategoryUIConfig());
        this.activate();
        this.addressList = [];

        this.subscribeToEventQueueService(this.domain, "SITE_CODE_CHANGED", () => {
            if (this.domain.currentSupplierNumber && this.domain.currentSiteCode && this.domain.currentSiteCode != this.userData.businessUnitObj.defaultSiteCode) {
                this.getSiteDetails();
            } else if (this.userData.businessUnitObj.activateSupplierBySiteCode != 'T') {
                this.getSiteDetailsList();
            }

            if (this.domain.currentSupplier?.businessUnit != this.userData.businessUnit || this.domain.currentSupplier?.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmAddressViewOnly = !this.userCanEdit;
                if (this.isSmAddressViewOnly) {
                    this.setScreenViewOnly();
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            }
            this.gotoAddress();
        });

        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            if (this.domain.currentSupplierNumber && this.domain.currentSiteCode && this.domain.currentSiteCode != this.userData.businessUnitObj.defaultSiteCode) {
                this.getSiteDetails();
            } else if (this.userData.businessUnitObj.activateSupplierBySiteCode != 'T') {
                this.getSiteDetailsList();
            }
            if (this.domain.currentSiteCode == null || this.domain.currentSiteCode == "" || this.domain.currentSiteCode == this.userData.businessUnitObj.defaultSiteCode) {
                this.addressList = [];
                this.smRecord = {};
                this.addressList.push(lodash.cloneDeep(this.smRecord));
                this.addressIdx = 0;
                this.smRecord.isSmUpdating = "T";
                this.smRecord.isSmCreating = "F";
                this.loadUILayout();
                this.assignViewDataSources(this.criticalView(), this.adminDrawerView());
            }
            if (this.domain.currentSupplier?.businessUnit != this.userData.businessUnit || this.domain.currentSupplier?.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmAddressViewOnly = !this.userCanEdit;
                if (this.isSmAddressViewOnly) {
                    this.setScreenViewOnly();
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            }
            this.gotoAddress();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_SAVE", () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_CANCEL", () => {
            if (this.addressList && this.addressList.length && this.addressIdx > -1) {
                this.gotoAddress();
            } else {
                this.cancelAddress();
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
        this.loadUILayout().then(()=> {
            if (!this.isFromSupplierCategoryUIConfig()) {
                this.loadSMAddressData();
                if (this.activateBySiteCode()) {
                    this.getSiteDetails();
                } else {
                    this.getSiteDetailsList();
                }
            }
        });
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "supplierCategoryDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    activate(): void {
        super.activate();
        this.disableDelete = false;
        this.smRecord = {};
        this.smAddressData = this.domain.getDomainData();
    }

    /**Set screen in view only mode */
    setScreenViewOnly(): void {
        this.isSmAddressViewOnly = true;
        let combinedArrayOfAllSection: TipQaUiElement[][] = [ this.criticalView(), this.adminDrawerView() ];
        this.assignViewDataSources(this.criticalView(), this.adminDrawerView());
        uiLayoutUtils.setScreenViewOnly(combinedArrayOfAllSection);
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
        this.sortableOptionsSMDrawer = this.getSortableOptionsProperties("adminDrawerView");
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties("criticalView");
        if (this.userData.isWebAdmin == false
            || this.isFromSupplierCategoryUIConfig() == false
            || (this.supplierCategoryDomain && this.supplierCategoryDomain.isSrSetupReadOnly)) {
            this.sortableOptionsSMDrawer = {
                "disabled": true};
            this.sortableOptionsCriticalView = {
                "disabled": true};
        }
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
                    this.updateSMAddress();
                }
                this.updating = false;
            }
        };
    }

    updateSMAddress(): void {
        console.log('updateSMAddress');
        this.updateCustomElementValidations();
        let criticalView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let adminDrawerView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);

        let uiLayout: Record<string, TipQaUiElement[]> = {
            "criticalView":    criticalView,
            "adminDrawerView": adminDrawerView
        };
        let uiLayoutString: string = JSON.stringify(uiLayout);
        this.supplierCategoryDomain.generalUILayout = uiLayoutString;
        this.supplierCategoryDomain.generalUILayoutChanged = true;
        this.supplierCategoryDomain.dataModified();
        this.supplierCategoryDomain.setOriginalSrCategorySpecificData(this.supplierCategoryDomain.srCategorySpecificData);
    }

    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection: TipQaUiElement[][] = [ this.criticalView(), this.adminDrawerView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.criticalView(), this.adminDrawerView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateSMAddress.bind(this));
    }

    setTypeCodes(): void {
    }

    assignViewDataSources(criticalView: TipQaUiElement[], adminDrawerView: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView);
    }

    defaultUiFields(): void {
        this.adminDrawerView.set([

        ]);
        this.criticalView.set([
            {
                "id":               "siteCode",
                "elementType":      "input",
                "displayLabelID":   "SITE_CODE",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "siteCode",
                "maxlength":        15,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "SITE_CODE"
            },
            {
                "id":                  "internalContact",
                "elementType":         "mixedcasesearchableinput",
                "displayLabelID":      "INTERNAL_CONTACT",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          this.smRecord,
                "bindValue":           "defaultInternalContact1",
                "ngClickEvent":        this.openLoginIdFindFormForPrimaryInternalContact.bind(this),
                "isDrilldown":         true,
                "drilldownClickEvent": this.drilldownInternalContact1.bind(this),
                "ngBlurEvent":         this.validateInternalContact1.bind(this),
                "maxlength":           8,
                "ngChangeEvent":       this.dataModified.bind(this),
                "cssClass":            'lowercase',
                "helpdoc_key":         "INTERNAL_CONTACT"
            },
            {
                "id":                 "internalContact2",
                "elementType":        "mixedcasesearchableinput",
                "displayLabelID":     "INTERNAL_CONTACT2",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          this.smRecord,
                "bindValue":           "defaultInternalContact2",
                "ngClickEvent":        this.openLoginIdFindFormForSecondaryInternalContact.bind(this),
                "isDrilldown":         true,
                "drilldownClickEvent": this.drilldownInternalContact2.bind(this),
                "ngBlurEvent":         this.validateInternalContact2.bind(this),
                "maxlength":           8,
                "ngChangeEvent":       this.dataModified.bind(this),
                "cssClass":            'lowercase',
                "helpdoc_key":         "INTERNAL_CONTACT_2"
            },
            {
                "id":               "hostSiteId",
                "elementType":      "mixedcaseinput",
                "displayLabelID":   "HOST_SITE_ID",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "hostSiteId",
                "maxlength":        40,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "HOST_SITE_ID"
            },
            {
                "id":               "phone",
                "elementType":      "mixedcaseinput",
                "displayLabelID":   "PHONE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "phone",
                "maxlength":        32,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "PHONE"
            },
            {
                "id":               "entidLdDoDaac",
                "elementType":      "mixedcaseinput",
                "displayLabelID":   "IAC_LD_DO_DAAC",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "entidLdDoDaac",
                "maxlength":        10,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "LD_DO_DAAC"
            },
            {
                "id":               "add1",
                "elementType":      "mixedcaseinput",
                "displayLabelID":   "ADDRESS_LINE_1",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "add1",
                "maxlength":        80,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "ADDRESS"
            },
            {
                "id":               "fax",
                "elementType":      "mixedcaseinput",
                "displayLabelID":   "FAX",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "fax",
                "maxlength":        32,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "FAX"
            },
            {
                "id":               "entidUnDuns",
                "elementType":      "mixedcaseinput",
                "displayLabelID":   "IAC_UN_DUNS",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "entidUnDuns",
                "maxlength":        10,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "UN_DUNS"
            },
            {
                "id":               "add2",
                "elementType":      "mixedcaseinput",
                "displayLabelID":   "ADDRESS_LINE_2",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "add2",
                "maxlength":        80,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "ADDRESS"
            },
            {
                "id":               "contact1",
                "elementType":      "mixedcaseinput",
                "displayLabelID":   "CONTACT1",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "contact1",
                "maxlength":        80,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "PURCHASING_CONTACT"
            },
            {
                "id":               "entidDCageCode",
                "elementType":      "mixedcaseinput",
                "displayLabelID":   "IAC_D_CAGE_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "entidDCageCode",
                "maxlength":        10,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "D_CAGE_CODE"
            },
            {
                "id":                "add3",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ADDRESS_LINE_3",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":       this.smRecord,
                "bindValue":         "add3",
                "maxlength":         80,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":       "ADDRESS"
            },
            {
                "id":                "contact1Phone",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT1_PHONE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "contact1Phone",
                "maxlength":         32,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "PURCHASING_CONTACT_PHONE"
            },
            {
                "id":                "city",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "city",
                "maxlength":         30,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "CITY"
            },
            {
                "id":                "add4",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ADDRESS_LINE_4",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "add4",
                "maxlength":         35,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "ADDRESS"
            },
            {
                "id":                "contact1Email",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT1_EMAIL",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "contact1Email",
                "maxlength":         100,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "PURCHASING_CONTACT_EMAIL"
            },
            {
                "id":                "state",
                "elementType":       "input",
                "displayLabelID":    "STATE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "state",
                "maxlength":         2,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "STATE"
            },
            {
                "id":                "add5",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ADDRESS_LINE_5",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "add5",
                "maxlength":         35,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "ADDRESS"
            },
            {
                "id":                "qualityContact",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT2",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "contact2",
                "maxlength":         80,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "QUALITY_CONTACT"
            },
            {
                "id":                "county",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "COUNTY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "county",
                "maxlength":         25,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "COUNTY"
            },
            {
                "id":                "add6",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ADDRESS_LINE_6",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "add6",
                "maxlength":         35,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "ADDRESS"
            },
            {
                "id":                "contact2Phone",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT2_PHONE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "contact2Phone",
                "maxlength":         32,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "QUALITY_CONTACT_PHONE"
            },
            {
                "id":                "zip",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "ZIP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "zip",
                "maxlength":         20,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "ZIP"
            },
            {
                "id":                "contact2Email",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "CONTACT2_EMAIL",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "contact2Email",
                "maxlength":         100,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "QUALITY_CONTACT_EMAIL"
            },
            {
                "id":                "province",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "PROVINCE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "province",
                "maxlength":         25,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "PROVINCE"
            },
            {
                "id":                "country",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "COUNTRY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "country",
                "maxlength":         25,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "COUNTRY"
            },
            {
                "id":                "www",
                "elementType":       "mixedcaseinput",
                "displayLabelID":    "WWW",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "www",
                "maxlength":         80,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "WEB_SITE_ADDRESS"
            },
            {
                "id":                "useForReports",
                "elementType":       "checkbox",
                "displayLabelID":    "USE_FOR_REPORTS",
                "isVisible":         true,
                "isReadOnly":        (this.smRecord.useForReports == "T" || this.smRecord.isOnlySiteCode),
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.smRecord,
                "bindValue":         "useForReports",
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "USE_FOR_REPORTS"
            },
            {
                "id":               "vName2",
                "elementType":      "mixedcaseinput",
                "displayLabelID":   "V_NAME_2",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.smRecord,
                "bindValue":        "vname2",
                "maxlength":        80,
                "ngChangeEvent":    this.dataModified.bind(this),
                "helpdoc_key":      "V_NAME_2"
            }

        ]);
        if (this.isFromSupplierCategoryUIConfig() && this.supplierCategoryDomain) {
            [ ...this.criticalView()
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.supplierCategoryDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
        this.viewlooker = this.criticalView();
    }

    dataModified(): void {
        this.domain.dataEdited = true;
        this.addressEdited = true;
    }

    loadSMAddressData(): void {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen(): void {
        this.smRecord = this.smAddressData.smResults ? this.smAddressData.smResults : this.smRecord;
        if (!this.smRecord.siteCode) {
            this.smRecord.siteCode = this.domain.getCurrentSiteCode();
        }
        this.formatDate();
        this.loadUILayout();
    }

    clickDeleteAddress(): void {
        if (this.smRecord.useForReports == 'T') {
            // shouldn't ever get here.
            this.showMessageBox("CANNOT_DELETE_USE_FOR_REPORTS", MESSAGE_DIALOG_BOX.OK);
        } else {
            this.showMessageBox("DELETE_RECORD_CONFIRM", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteAddress();
                }
            });
        }
    }

    deleteAddress(): void {
        if (this.smRecord.useForReports == 'T') {
            // shouldn't ever get here.
            this.showMessageBox("CANNOT_DELETE_USE_FOR_REPORTS", MESSAGE_DIALOG_BOX.OK);
        } else if (this.smRecord && this.smRecord.gvendorSitesPk) {
            let params: SiteDetailsCreateOrUpdateRequestDTO = lodash.cloneDeep(this.smRecord);
            params.rstatus = 'I'; // We don't actually delete, just mark inactive
            params.srCategory = this.domain.currentSupplier?.srCategory || this.domain.srSetup?.srCategory;
            params.isReportsUpdating = "F";
            params.isSmUpdating = "T";
            params.vnumber = this.domain.currentSupplier?.supplier || this.domain.currentSupplierNumber;
            this.smAddressService.saveSmAddress(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.isSuccess) {
                        this.addressList.splice(this.addressIdx, 1);
                        if (this.addressList.length <= this.addressIdx) {
                            this.addressIdx--;
                        }
                        if (this.addressList.length == 0) {
                            this.smRecord = {};
                            this.setScreenViewOnly();
                            this.addressEdited = false;
                            this.isSmAddressViewOnly = false;
                            this.disableDelete = true;
                            this.loadUILayout();
                        } else {
                            this.gotoAddress();
                        }
                    } else {
                        this.showMessageBox("DELETE_FAILED", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            });
        }
    }

    saveData(): void {
        if (this.validateSiteCode() && this.validateRequiredField() && this.validateContactsOnSave()) {
            this.smRecord.businessUnit = this.smRecord.businessUnit ? this.smRecord.businessUnit : this.userData.businessUnit;
            let smRecordParams: SiteDetailsCreateOrUpdateRequestDTO = lodash.cloneDeep(this.smRecord);
            smRecordParams.srCategory = this.domain.currentSupplier?.srCategory || this.domain.srSetup?.srCategory;
            smRecordParams.vnumber = this.domain.currentSupplier?.supplier || this.domain.currentSupplierNumber;
            
            // TWJ-9570 : need to set this flag "isReportsUpdating" true if there is a site code exist.
            // In case of supplier in BU not managed by site code will have default site code 'N/A' exists in database.
            if ((this.addressList.length && (this.addressIdx > -1)) || !this.activateBySiteCode()) {
                smRecordParams.isReportsUpdating = "T";
            } else {
                smRecordParams.isReportsUpdating = "F";
            }
            this.smAddressService.saveSmAddress(smRecordParams).subscribe(data => {
                if (data.message) {
                    if (data.message == 'REACTIVATE_SITE_CODE') {
                        this.askReactivate();
                    } else {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    let newrec: GVendorSites = data.smRecord;
                    let customDataParam: GVendorSitesExt = lodash.cloneDeep(newrec);
                    customDataParam.supplier = customDataParam.vnumber;
                    this.saveCustomElementsData(customDataParam, false).then(() => {
                        if (this.smRecord.isSmCreating === "T") {
                            if (this.activateBySiteCode()) {
                                this.domain.currentSupplier.siteCode = newrec.siteCode;
                                this.domain.setCurrentSiteCode(newrec.siteCode);
                                this.addressList[0] = newrec;
                            } else {
                                this.addressList.push(newrec);
                                this.addressIdx = this.addressList.length - 1;
                                if (newrec.siteCode != null) {
                                    this.domain.setCurrentSiteCode(newrec.siteCode);
                                }
                            }
                        } else {
                            this.addressList[this.addressIdx] = newrec;
                        }
                        this.setValuesAfterSavingData(newrec);
                        // Trigger UI update for OnPush change detection
                        this.refreshDataSource.update(v => v + 1);
                    });
                }
            });
        } else {
            this.drawRedBorders();
        }
    }

    askReactivate(): void {
        this.showMessageBox("REACTIVATE_SITE_CODE", MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == MESSAGE_DIALOG_BOX.YES) {
                let params: SiteDetailsReactivateRequestDTO = {
                    "siteCode":     this.smRecord.siteCode,
                    "vnumber":      this.smRecord.vnumber,
                    "businessUnit": this.userData.businessUnit
                };
                this.smAddressService.reactivateSmAddress(params).subscribe(data => {
                    let newrec: GVendorSites = data.smRecord;
                    let customDataParam: GVendorSitesExt = lodash.cloneDeep(newrec);
                    customDataParam.supplier = customDataParam.vnumber;
                    this.saveCustomElementsData(customDataParam, false).then(() => {
                        if (this.activateBySiteCode()) {
                            this.domain.currentSupplier.siteCode = newrec.siteCode;
                            this.domain.setCurrentSiteCode(newrec.siteCode);
                            this.addressList[0] = newrec;
                        } else {
                            this.addressList.push(newrec);
                            this.addressIdx = this.addressList.length - 1;
                        }
                        this.setValuesAfterSavingData(newrec);
                        // Trigger UI update for OnPush change detection
                        this.refreshDataSource.update(v => v + 1);
                    });
                });
            }
        });
    }

    setValuesAfterSavingData(newrec: GVendorSites): void {
        this.gotoAddress();
        this.formatDate();
        this.eraseRedBorders();
        if (this.activateBySiteCode()) {
            this.lookUpUIElementById.get("siteCode").isReadOnly = true;
        }
        if (newrec.useForReports == "T") {
            this.addressList.forEach((site) => {
                site.useForReports = ((site.gvendorSitesPk == newrec.gvendorSitesPk) ? 'T' : 'F');
            });
            this.loadUILayout();
        }
        this.domain.dataEdited = false;
        this.addressEdited = false;
    }

    validateSiteCode(): boolean {
        let site: SiteDetailsResultDTO = this.addressList.find((item) => {
            return item.siteCode == this.smRecord.siteCode;
        });

        if (!site || (site && site.gvendorSitesPk == this.smRecord.gvendorSitesPk)) {
            return true;
        } else {
            this.showMessageBox('SITE_CODE_ALREADY_EXISTS', MESSAGE_DIALOG_BOX.OK);
            return false;
        }
    }

    /**Validate required fields */
    validateRequiredField(): boolean {
        let isValid: boolean = true;
        if (!this.smRecord.siteCode) {
            isValid = false;
        }
        
        this.criticalView().forEach((element) => {
            isValid = isValid == true ? this.isElementValid(element, this.smRecord) : isValid;
        });

        if (!isValid) {
            this.showMessageBox('ENTER_REQUIRED_FIELDS', MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders(): void {
        if (!this.smRecord.siteCode) {
            this.lookUpUIElementById.get("siteCode").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("siteCode").drawRedBorder = false;
        }
        if (this.lookUpUIElementById.get("entidLdDoDaac").isRequired && !this.smRecord.iacLdDoDaac) {
            this.lookUpUIElementById.get("entidLdDoDaac").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("entidLdDoDaac").drawRedBorder = false;
        }
        if (this.lookUpUIElementById.get("entidDCageCode").isRequired && !this.smRecord.iacDCageCode) {
            this.lookUpUIElementById.get("entidDCageCode").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("entidDCageCode").drawRedBorder = false;
        }
        if (this.lookUpUIElementById.get("entidUnDuns").isRequired && !this.smRecord.iacUnDuns) {
            this.lookUpUIElementById.get("entidUnDuns").drawRedBorder = true;
        } else {
            this.lookUpUIElementById.get("entidUnDuns").drawRedBorder = false;
        }
    }

    /**Draw red borders around required fields. */
    eraseRedBorders(): void {
        this.lookUpUIElementById.get("siteCode").drawRedBorder = false;
        this.lookUpUIElementById.get("entidLdDoDaac").drawRedBorder = false;
        this.lookUpUIElementById.get("entidDCageCode").drawRedBorder = false;
        this.lookUpUIElementById.get("entidUnDuns").drawRedBorder = false;
    }
    /**Draw red asterisk after field label */
    drawAsterisks(): void {

    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(): void {
        /*         this.smRecord.dateIdentified = this.smRecord.dateIdentified? this.frmtDateToDate(this.smRecord.dateIdentified) : null;
        this.smRecord.smDateReq = this.smRecord.smDateReq ? this.frmtDateToDate(this.smRecord.smDateReq) : null;
        this.smRecord.dateResponseReceived = this.smRecord.dateResponseReceived ? this.frmtDateToDate(this.smRecord.dateResponseReceived) : null;
        this.smRecord.smExtension = this.smRecord.smExtension ? this.frmtDateToDate(this.smRecord.smExtension) : null;
 */    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(): Promise<any>  {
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
                "screenName":   'smAddress',
                "typeCode":     srCategory,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            return super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj: Record<string, TipQaUiElement[]> = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                        let allSavedElements: Map<string|number, TipQaUiElement> = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements: Map<string|number, TipQaUiElement> = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.adminDrawerView() ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
                        }
                    }
                } else {
                    // TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName);
                    if (result && result.message) {
                        // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView(), this.adminDrawerView());
                let combinedArrayOfAllSection: TipQaUiElement[][] = [ this.criticalView(), this.adminDrawerView() ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.enableDisableField();
                this.drawAsterisks();
                this.applyMenuItemAccess();
                if (this.isSmAddressViewOnly) {
                    this.setScreenViewOnly();
                }
                if (this.isFromSupplierCategoryUIConfig()) {
                    this.uiConfigSetup();
                }
                if (this.smRecord) {
                    let customDataParam: any = lodash.cloneDeep(this.smRecord);
                    customDataParam.supplier = customDataParam.vnumber;
                    this.loadCustomElementsData(customDataParam, false);
                }
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                // Trigger OnPush re-render now that criticalView, lookUpUIElementById,
                // and dataSource references are all fully set up
                this.refreshDataSource.update(v => v + 1);
            });
        });
    }

    /** Disable and enable field based on SM type */
    enableDisableField(): void {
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
        let adminDrawerView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);

        let uiLayout: Record<string, TipQaUiElement[]> = { "criticalView": criticalView, "adminDrawerView": adminDrawerView };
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

    emptySiteInfo(): void {
        this.smRecord.vnumber = '';
        this.smRecord.siteCode = '';
        this.smRecord.businessUnit = '';
        this.smRecord.add1 = '';
        this.smRecord.add2 = '';
        this.smRecord.add3 = '';
        this.smRecord.city = '';
        this.smRecord.state = '';
        this.smRecord.zip = '';
        this.smRecord.province = '';
        this.smRecord.county = '';
        this.smRecord.country = '';
        this.smRecord.phone = '';
        this.smRecord.fax = '';
        this.smRecord.www = '';
        this.smRecord.contact1 = '';
        this.smRecord.contact1Phone = '';
        this.smRecord.contact1Email = '';
        this.smRecord.contact2 = '';
        this.smRecord.contact2Phone = '';
        this.smRecord.contact2Email = '';
        this.smRecord.add4 = '';
        this.smRecord.add5 = '';
        this.smRecord.add6 = '';
        this.smRecord.hostSiteId = '';
        this.smRecord.entidDCageCode = '';
        this.smRecord.entidLdDoDaac = '';
        this.smRecord.entidUnDuns = '';
        this.smRecord.vname2 = '';
    }

    setDefaultValues(): void {
        this.smRecord.vnumber = this.domain.currentSupplierNumber;
        this.smRecord.siteCode = '';
        this.smRecord.businessUnit = this.domain.supplierBusinessUnit;
        this.smRecord.useForReports = 'F';
        this.smRecord.rstatus = 'A';
        this.smRecord.iacDCageCode = 'F';
        this.smRecord.iacLbAnsiTi220 = 'F';
        this.smRecord.iacLdDoDaac = 'F';
        this.smRecord.iacLhEhibcc = 'F';
        this.smRecord.iacUnDuns = 'F';
        this.smRecord.iacEanUcc0 = 'F';
        this.smRecord.iacEanUcc1 = 'F';
        this.smRecord.iacEanUcc2 = 'F';
        this.smRecord.iacEanUcc3 = 'F';
        this.smRecord.iacEanUcc4 = 'F';
        this.smRecord.iacEanUcc5 = 'F';
        this.smRecord.iacEanUcc6 = 'F';
        this.smRecord.iacEanUcc7 = 'F';
        this.smRecord.iacEanUcc8 = 'F';
        this.smRecord.iacEanUcc9 = 'F';
        this.smRecord.codeUsedForUid = 'F';
        this.smRecord.codeUsedForUid = 'F';
        this.smRecord.gvendorSitesPk = 0;
        this.smRecord.supplier = this.domain.currentSupplierNumber;
        this.smRecord.supplierName = this.domain.currentSupplier?.supplierName || '';

        // SrSetup for default contact info
        let params: SrCategoryRequestDTO = {
            "businessUnit":     this.domain.supplierBusinessUnit,
            "supplierCategory": this.domain.currentSupplier?.srCategory || this.domain.srSetup?.srCategory
        };
        this.supplierMasterService.getSrSetup(params).subscribe(data => {
            this.smRecord.defaultInternalContact1 = data.supplierCategory.defaultInternalContact1;
            this.smRecord.defaultInternalContact2 = data.supplierCategory.defaultInternalContact2;
        });
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V" || !this.userCanEdit) {
            this.setScreenViewOnly();
        }
    }

    gotoAddress(): void {
        this.smRecord = lodash.cloneDeep(this.addressList[this.addressIdx]);
        this.domain.currentSiteCode = this.smRecord.siteCode;
        this.smRecord.isSmUpdating = "T";
        this.smRecord.isSmCreating = "F";
        this.domain.dataEdited = false;
        this.addressEdited = false;
        this.disableDelete = false;
        this.loadUILayout();

        if ((!this.activateBySiteCode()) && (this.smRecord.siteCode == this.userData.businessUnitObj.defaultSiteCode)) {
            this.setScreenViewOnly();
        } else {
            if (this.isSmAddressViewOnly) {
                this.setScreenViewOnly();
            } else {
                this.enableFields();
            }
        }
        if (this.smRecord) {
            let customDataParam: any = lodash.cloneDeep(this.smRecord);
            customDataParam.supplier = customDataParam.vnumber;
            this.loadCustomElementsData(customDataParam, false);
        }
    }

    cancelAddress(): void {
        if (this.addressList.length > 0 && this.addressIdx != -1) {
            this.smRecord = lodash.cloneDeep(this.addressList[this.addressIdx]);
        }
        this.smRecord.isSmUpdating = "T";
        this.smRecord.isSmCreating = "F";
        this.domain.dataEdited = false;
        this.addressEdited = false;
        this.loadUILayout();

        if ((!this.activateBySiteCode()) && (this.smRecord.siteCode == this.userData.businessUnitObj.defaultSiteCode)) {
            this.setScreenViewOnly();
        } else {
            if (this.isSmAddressViewOnly) {
                this.setScreenViewOnly();
            } else {
                this.enableFields();
            }
        }
    }

    enableFields(): void {
        this.isSmAddressViewOnly = false;
        let enable: boolean = true;
        let combinedArrayOfAllSection: TipQaUiElement[][]= [ this.criticalView(), this.adminDrawerView() ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.lookUpUIElementById.get("siteCode").isReadOnly = (this.smRecord && (this.smRecord.isSmUpdating == 'T'));
        this.lookUpUIElementById.get("useForReports").isReadOnly = (this.smRecord && (this.smRecord.useForReports == "T" || this.smRecord.isOnlySiteCode));
        this.lookUpUIElementById.get("hostSiteId").isReadOnly = !enable;
        this.lookUpUIElementById.get("add1").isReadOnly = !enable;
        this.lookUpUIElementById.get("add2").isReadOnly = !enable;
        this.lookUpUIElementById.get("add3").isReadOnly = !enable;
        this.lookUpUIElementById.get("city").isReadOnly = !enable;
        this.lookUpUIElementById.get("state").isReadOnly = !enable;
        this.lookUpUIElementById.get("zip").isReadOnly = !enable;
        this.lookUpUIElementById.get("province").isReadOnly = !enable;
        this.lookUpUIElementById.get("county").isReadOnly = !enable;
        this.lookUpUIElementById.get("country").isReadOnly = !enable;
        this.lookUpUIElementById.get("phone").isReadOnly = !enable;
        this.lookUpUIElementById.get("fax").isReadOnly = !enable;
        this.lookUpUIElementById.get("www").isReadOnly = !enable;
        this.lookUpUIElementById.get("internalContact").isReadOnly = !enable;
        this.lookUpUIElementById.get("internalContact2").isReadOnly = !enable;
        this.lookUpUIElementById.get("contact1").isReadOnly = !enable;
        this.lookUpUIElementById.get("contact1Phone").isReadOnly = !enable;
        this.lookUpUIElementById.get("contact1Email").isReadOnly = !enable;
        this.lookUpUIElementById.get("qualityContact").isReadOnly = !enable;
        this.lookUpUIElementById.get("contact2Phone").isReadOnly = !enable;
        this.lookUpUIElementById.get("contact2Email").isReadOnly = !enable;
        this.lookUpUIElementById.get("add4").isReadOnly = !enable;
        this.lookUpUIElementById.get("add5").isReadOnly = !enable;
        this.lookUpUIElementById.get("add6").isReadOnly = !enable;
        this.lookUpUIElementById.get("entidDCageCode").isReadOnly = !enable;
        this.lookUpUIElementById.get("entidLdDoDaac").isReadOnly = !enable;
        this.lookUpUIElementById.get("entidUnDuns").isReadOnly = !enable;
        this.assignViewDataSources(this.criticalView(), this.adminDrawerView());
    }

    createAddress(): void {
        this.emptySiteInfo();
        this.setDefaultValues();
        this.dataModified();
        this.loadUILayout().then(() => {
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
            this.enableFields();
        });
    }

    getSiteDetails(): void {
        let params: SiteDetailsRequestDTO = {
            "businessUnit":   this.domain.supplierBusinessUnit,
            "siteCode":       this.domain.currentSiteCode,
            "supplierNumber": this.domain.currentSupplierNumber
        };
        this.smAddressService.getSiteDetails(params).subscribe(data => {
            this.addressList = [];
            this.smRecord = data ? data : {};
            this.addressList.push(lodash.cloneDeep(this.smRecord));
            this.addressIdx = 0;
            this.smRecord.isSmUpdating = "T";
            this.smRecord.isSmCreating = "F";
            this.loadUILayout();
            this.assignViewDataSources(this.criticalView(), this.adminDrawerView());
            // Trigger UI update for OnPush (same pattern as save at line 913)
            this.refreshDataSource.update(v => v + 1);
        });
    }

    getSiteDetailsList(): void {
        let params: BaseSupplierRequestDTO = {
            "businessUnit":   this.domain.supplierBusinessUnit,
            "supplierNumber": this.domain.currentSupplierNumber
        };
        this.smAddressService.getSiteDetailsList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.addressList = data.addressDtoList;
                this.addressIdx = -1;
                if (this.addressList && this.addressList.length) {
                    // Find the address that matches the current site code
                    const targetSiteCode = this.domain.currentSiteCode;
                    if (targetSiteCode) {
                        const matchingIndex = this.addressList.findIndex(addr => addr.siteCode === targetSiteCode);
                        this.addressIdx = matchingIndex >= 0 ? matchingIndex : 0;
                    } else {
                        this.addressIdx = 0;
                    }
                    this.gotoAddress();
                } else {
                    // No addresses returned (e.g., supplier only has N/A site code, filtered out by server)
                    // Reset smRecord and reload layout so the tab renders a blank usable form
                    this.smRecord = {};
                    this.loadUILayout();
                    this.assignViewDataSources(this.criticalView(), this.adminDrawerView());
                }
                // Trigger UI update for OnPush (same pattern as save at line 913)
                this.refreshDataSource.update(v => v + 1);
            }
        });
    }

    validateInternalContact1(): void {
        this.validateInternalContact("defaultInternalContact1");
    }

    validateInternalContact2(): void {
        this.validateInternalContact("defaultInternalContact2");
    }

    isSingleCase(value: string): string {
        if (value == value.toUpperCase()) {
            return null;
        } else if (value == value.toLowerCase()) {
            return null;
        } else {
            return this.lang().INVALID_MIXED;
        }
    }

    validateInternalContact(id: string): void {
        if (this.smRecord[id]) {
            // Check for mixed case
            this.warningMessage = this.isSingleCase(this.smRecord[id]);
            if (this.warningMessage) {
                this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                this.smRecord[id] = "";
            } else {
                let params: NcBaseDTO = {
                    "loginId": this.smRecord[id]
                };
                this.smAddressService.validateInternalContact(params).subscribe(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                        this.smRecord[id] = "";
                    }
                });
            }
        }
    }

    validateContactsOnSave(): boolean {
        if (this.smRecord.defaultInternalContact2 != null && (this.smRecord.defaultInternalContact1 == null || this.smRecord.defaultInternalContact1 == "")) {
            this.showMessageBox('ENTER_PRIMARY_CONTACT', MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#internalContact').focus();
            });
            return false;
        }
        return true;
    }

    hasPrevious(): boolean {
        if (this.addressList && this.addressList.length && this.addressIdx > 0) {
            return true;
        }
        return false;
    }

    hasNext(): boolean {
        if (this.addressList && this.addressList.length && this.addressIdx < (this.addressList.length - 1)) {
            return true;
        }
        return false;
    }

    first(): void {
        this.addressIdx = 0;
        this.gotoAddress();
    }

    prev(): void {
        this.addressIdx--;
        this.gotoAddress();
    }

    next(): void {
        this.addressIdx++;
        this.gotoAddress();
    }

    last(): void {
        this.addressIdx = this.addressList.length - 1;
        this.gotoAddress();
    }

    openLoginIdFindFormForPrimaryInternalContact(): void {
        this.loginIdFindFromData = 'defaultInternalContact1';
        this.openLoginIdFindForm();
    }

    openLoginIdFindFormForSecondaryInternalContact(): void {
        this.loginIdFindFromData = 'defaultInternalContact2';
        this.openLoginIdFindForm();
    }

    openLoginIdFindForm(): void {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData: LoginIdFindFormEvent): void {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.smRecord[this.loginIdFindFromData] = selectedRowsData[0].loginId;
            this.dataModified();
            this.refreshDataSource.update(v => v + 1);
        }
    }

    drilldownInternalContact1(): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(this.smRecord.defaultInternalContact1, this.getVariMessage('INTERNAL_CONTACT'), INFO_DRILLDOWN_TYPE.ASSIGNTO)
        });
    }

    drilldownInternalContact2(): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(this.smRecord.defaultInternalContact2, this.getVariMessage('INTERNAL_CONTACT2'), INFO_DRILLDOWN_TYPE.ASSIGNTO)
        });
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
                                this.cancelAddress();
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

    canDelete() {
        if (this.isSmAddressViewOnly || this.addressEdited) {
            return false;
        }

        // TWJ-9531 - If only one address record exists, then allow the user to delete it without checking the useForReports flag for the BU that is not activated by site code
        if (this.addressList && this.addressList.length === 1 && this.addressList[0].siteCode != 'N/A') {
            return true;
        }

        return lodash.size(this.addressList) > 0;
    }
}

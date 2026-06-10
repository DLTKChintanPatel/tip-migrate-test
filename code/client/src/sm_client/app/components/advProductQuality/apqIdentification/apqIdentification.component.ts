import { AfterViewInit, Component, OnDestroy, OnInit, signal, effect, viewChild, viewChildren, ChangeDetectionStrategy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import lodash from "lodash";
import $log from 'hlog';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AdvProductQualityRequestDTO } from "src/sm_client/app/common/dataservice/dto/advProductQualityRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipQaDropDownSelectOptions, TipQaUiElement } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { AdvProductQualityDomain, ExtendedApqRecord } from "../advProductQuality.domain";
import { AdvProductQualityService } from "../advProductQuality.svc";
import { AdvProductQualityCommonController } from "../advProductQualityCommon.controller";
import { ApqTypeDomain } from "../apqAdministration/moduleSetup/apqType/apqType.domain";
import { TipUiSortableOptions, TipUiSortableComponent } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { ApqCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqCreateOrUpdateRequestDTO.model";
import { ApqRecord } from "src/sm_client/app/common/dataservice/domain/apqRecord.model";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull } from "src/sm_client/app/utils/objectUtils";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { AlternatePartFindFormComponent, AlternatePartFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { LoadLayoutResponseDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutResponseDTO.model";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { populateCustomerName } from "src/sm_client/app/utils/customerUtils";
import { PartNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/partNumberResponseDTO.model";
import { TipValidationTypeInfoComponent } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";

interface ApqIdentificationApqRecord extends ExtendedApqRecord {
    supplierList?: TipQaDropDownSelectOptions[],
    siteCodeList?: TipQaDropDownSelectOptions[]}

type ApqTypeValidationField = { lockField: string; validationField: string; requiredField: string; forceRequiredField: string; }

@Component({
    selector: 'apq-identification',
    templateUrl: "./apqIdentification.html",
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        TipQaUiSignalComponent,
        TipInfoDrilldownComponent,
        PoNumberFindFormComponent,
        AlternatePartFindFormComponent,
        PartNumberFindFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        ContractFindFormComponent,
        ProjectFindFormComponent,
        ProgramFindFormComponent,
        CustomerFindFormComponent,
        LoginIdFindFormComponent,
        SupplierFindFormComponent,
        DataSegmentFindFormComponent,
        TipValidationTypeInfoComponent
    ]
})
export class ApqIdentificationComponent extends AdvProductQualityCommonController implements OnInit, OnDestroy, AfterViewInit {
    apqsn: number;
    apqRecord = signal<ApqIdentificationApqRecord>({});

    // ✨ Writable signals: Support two-way binding with tip-ui-sortable [(list)]
    criticalView = signal<TipQaUiElement[]>([]);
    partView = signal<TipQaUiElement[]>([]);
    standardView = signal<TipQaUiElement[]>([]);

    receiving: boolean;
    updating: boolean;
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsPartView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    zoomMemoFormView = viewChild(TipZoomMemoFormComponent);
    elementComponentList = viewChildren(TipQaUiSignalComponent);
    // Find forms
    isOwnerValid: boolean;
    warningMessage: string;
    originalPONumber: string;
    originalPOLineNumber: number;
    originalReleaseNumber: number;
    loadedApqPn: string;

    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    poNumberFindFormView = viewChild(PoNumberFindFormComponent);
    alternateFindForm = new LazyLoadedChildHelper<AlternatePartFindFormComponent>();
    alternateFindFormView = viewChild(AlternatePartFindFormComponent);
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormView = viewChild(PartNumberFindFormComponent);
    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    productGroupFindFormView = viewChild(ProductGroupFindFormComponent);
    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    productSubGroupFindFormView = viewChild(ProductSubGroupFindFormComponent);
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    contractFindFormView = viewChild(ContractFindFormComponent);
    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormComponentView = viewChild(ProjectFindFormComponent);
    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    programFindFormView = viewChild(ProgramFindFormComponent);
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    customerFindFormView = viewChild(CustomerFindFormComponent);
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormView = viewChild(LoginIdFindFormComponent);
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormView = viewChild(SupplierFindFormComponent);
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownComponentView = viewChild(TipInfoDrilldownComponent);
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    dataSegmentFindFormView = viewChild(DataSegmentFindFormComponent);
    adminUiDrawerView = viewChild(TipAdminUiDrawerComponent);
    constructor(public angularDataService: AngularDataService, public navigationService: NavigationService,
        public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public advProductQualityService: AdvProductQualityService, public apqTypeDomain: ApqTypeDomain, public router: Router) {
        super( 'apqIdentification', angularDataService, navigationService, domain, tipSharedService, notificationService, advProductQualityService, router);

        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("apqsn"))  {
            let apqsn = url.searchParams.get("apqsn");
            if (apqsn) {
                this.apqsn = Number.parseInt(apqsn);
            }
        } else {
            this.apqsn = this.navigationService.getCurrentParams().apqsn;
        }
        this.isFromUIConfig = false;
        this.domain.currentTab = this.name;

        // ✨ Effect: Update dataSource for non-custom elements when apqRecord changes - SIGNAL FRIENDLY
        effect(() => {
            const record = this.apqRecord(); // Track apqRecord changes
            this.customElementData();
            // ✨ Immutable signal updates - but preserve custom element dataSource
            // Custom elements use customElementData signal, not apqRecord
            this.criticalView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );

            this.partView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );

            this.standardView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );

            this.adminDrawerView.update(elements =>
                elements.map(el => el.isCustomElement ? el : {...el, dataSource: record})
            );
        });

        // Setup lazy-loaded component effects
        this.setupLazyLoadedComponentEffects();
    }

    /**
     * Setup effects to sync lazy-loaded child components when they become available
     */
    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.poNumberFindFormView();
            if (component) {
                this.poNumberFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.alternateFindFormView();
            if (component) {
                this.alternateFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.partNumberFindFormView();
            if (component) {
                this.partNumberFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.productGroupFindFormView();
            if (component) {
                this.productGroupFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.productSubGroupFindFormView();
            if (component) {
                this.productSubGroupFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.contractFindFormView();
            if (component) {
                this.contractFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.projectFindFormComponentView();
            if (component) {
                this.projectFindFormComponent.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.programFindFormView();
            if (component) {
                this.programFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.customerFindFormView();
            if (component) {
                this.customerFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.loginIdFindFormView();
            if (component) {
                this.loginIdFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.supplierFindFormView();
            if (component) {
                this.supplierFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.infoDrillDownComponentView();
            if (component) {
                this.infoDrillDownComponent.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.dataSegmentFindFormView();
            if (component) {
                this.dataSegmentFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.adminUiDrawerView();
            if (component) {
                component.handleAdminUIPaneOpenClose('APQIdentificationParentId', false);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();

        // Initialize language variables - this was missing and causing lang() to be undefined
        if (this.navigationService.getCurrentState().name?.includes('apqtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.apqRecord.set({});
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
        }

        this.subscribeToEventQueueService(this.domain, "CREATE_APQ", () => {
            this.initializeApqIdentificationFields();
        });

        this.subscribeToEventQueueService(this.domain, "MAKE_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_APQ", () => {
            this.saveData(false);
        });

        this.subscribeToEventQueueService(this.domain, "APQ_RECORD_CHANGED", () => {
            this.initializeApqIdentificationFields();
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, "APQ_TYPE_RECORD_CHANGED", (recordSaved) => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            if (recordSaved.payload) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, "CANCEL_APQ_TYPE_CHANGES", () => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.apqTypeDomain, "APQ_SHOW_HISTORY_CHANGED", () => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.initializeApqIdentificationFields();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeApqIdentificationFields();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "apqTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    initializeUILayout() {
        this.loadUILayout().then(() => {
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView());
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView());
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.partView());
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView());
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            if (this.isFromUIConfig) {
                this.apqRecord.set({});
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.apqRecord());
            }
            if (this.isIdentificationViewOnly()) {
                this.setScreenViewOnly();
            }
            if (this.userData.restrictSupplier && !this.isFromUIConfig) {
                this.getDefaultContacts(this.apqRecord());
            }
            this.populateSupplierSiteCodes(this.lookUpUIElementById.has("apqSupplier")
                ? this.lookUpUIElementById.get("apqSupplier").isReadOnly
                : false);
            this.setSupplierAndSiteCodeReadOnly(true);
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
            this.subscribeForRecordLockNotification();
        });

    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.partView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isIdentificationViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || this.apqRecord().apqStatus != 'NEW';
    }

    getApqRecordForIdentification() {
        this.apqRecord.set(lodash.cloneDeep(this.domain.getApqRecord() ? this.domain.getApqRecord() : {}));
        this.loadedApqPn = this.apqRecord().apqPn;
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView(), this.criticalView(), this.partView(), this.standardView() ];
    }

    /** Disable and enable field based on APQ type */
    enableDisableField() {
        if (this.domain.getApqType()) {
            let uiElementsToEnableDisableFields = this.getUiElementsToApqTypeValidationFields();
            let uiElementsKey = Object.keys(uiElementsToEnableDisableFields);
            uiElementsKey.forEach(elementId => {
                let lockAndValidationField = uiElementsToEnableDisableFields[elementId];
                let lockFieldValue = this.domain.getApqType()[lockAndValidationField.lockField];
                let validateFieldValue = this.domain.getApqType()[lockAndValidationField.validationField] ?
                    this.domain.getApqType()[lockAndValidationField.validationField] : "O";
                let requiredFieldValue = this.domain.getApqType()[lockAndValidationField.requiredField];
                let forceRequiredValue = this.domain.getApqType()[lockAndValidationField.forceRequiredField];

                this.setElementState(elementId, lockFieldValue, validateFieldValue, requiredFieldValue, forceRequiredValue);
            });
        }
    }

    isTrueValue(value: string) {
        if (value == 'T') {
            return true;
        }
        if (value == 'F') {
            return false;
        }
        return Boolean(value);
    }

    setElementState(element: string|number, readOnlyValue, validateValue: string, isRequired, forceRequired) {
        let uiElement = this.lookUpUIElementById.get(element);
        if (!uiElement) {
            return;
        }
        uiElement.isReadOnly = this.isTrueValue(readOnlyValue) || this.readOnlyBasedOnSupplier(element);
        uiElement.validationType = validateValue;
        uiElement.isRequired = (validateValue == 'V' || this.isTrueValue(isRequired) || this.isTrueValue(forceRequired));
        uiElement.isLocked = this.isTrueValue(readOnlyValue);
        uiElement.forceRequired = this.isTrueValue(forceRequired);
    }

    readOnlyBasedOnSupplier(element: string|number) {
        if (!this.domain?.supplierRestrictionObj?.supplierRestricted) {
            return false;
        }
        let supplierFieldId = [ "apqSupplier" ];
        let disableWhenSupRestricted = [ "siteCode", "apqContract", "apqProject", "customerNumber", "customerName" ];
        const elementStr = "" + element;
        if ((supplierFieldId.includes(elementStr) && !this.domain?.supplierRestrictionObj?.hasMultipleSupplier)
            || disableWhenSupRestricted.includes(elementStr) ) {
            return true;
        }
        return false;
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    activateTypeCodeSetup() {
        uiLayoutUtils.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent() {
        uiLayoutUtils.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateApqType.bind(this));
    }

    updateApqType() {
        if (this.isWebAdminAndFromUiConfig() && this.apqTypeDomain && !this.apqTypeDomain.isScreenReadOnly) {
            // Rebuild the lookup map from the current views so we read the just-toggled element (not stale/orphaned objects from a prior rebuild).
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.updateCustomElementsValidations();
            this.apqTypeDomain.recordEdited = true;
            this.apqTypeDomain.saveDataDisable = false;
            let uiElementsToApqTypeValidationFields = this.getUiElementsToApqTypeValidationFields();
            let uiElementsForValidation = Object.keys(uiElementsToApqTypeValidationFields);
            uiElementsForValidation.forEach(elementId => {
                let validationFields = uiElementsToApqTypeValidationFields[elementId];
                if (validationFields.lockField) {
                    this.domain.getApqType()[validationFields.lockField] = this.lookUpUIElementById.get(elementId).isLocked ? "T" : "F";
                }
                if (validationFields.validationField) {
                    this.domain.getApqType()[validationFields.validationField] = this.lookUpUIElementById.get(elementId).validationType;
                }
                if (validationFields.forceRequiredField) {
                    this.domain.getApqType()[validationFields.forceRequiredField] = this.lookUpUIElementById.get(elementId).forceRequired;
                }
            });
            this.setIsRequiredBasedOnPoNumber();
        }
    }

    setIsRequiredBasedOnPoNumber() {
        this.lookUpUIElementById.get("apqPo").isRequired = this.domain.getApqType().poNumberValidate == 'V';
        this.lookUpUIElementById.get("apqLn").isRequired = this.domain.getApqType().poNumberValidate == 'V';
        this.lookUpUIElementById.get("releaseNum").isRequired = this.domain.getApqType().poNumberValidate == 'V';
    }

    loadUILayout() {
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getApqType()) && this.domain.getApqType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getApqType().type,
                    "typeRev":      this.domain.getApqType().typeRev,
                    "businessUnit": this.userData.businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && lodash.isString(result.layoutObject)) {
                        let uiLayoutObj = JSON.parse(result.layoutObject);
                        // this.domain.uiLayout = result; // TODO:
                        if (uiLayoutObj) {
                            $log.info("Loading custom layout from server");
                            this.processUILayoutString(uiLayoutObj);
                        }
                    } else {
                        if (result && result.message) {
                            $log.warn("Error from server on uiLoad: ", result.message);
                        }
                    }
                    return result;
                });
            });
        }
        return Promise.resolve({} as LoadLayoutResponseDTO);
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.partView, uiLayoutObj.criticalView, uiLayoutObj.standardView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView(), this.partView(), this.criticalView(), this.standardView() ]);
        let viewList = [ 'adminDrawerView', 'partView', 'criticalView', 'standardView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
        this.resetSegmentLabelEditEnabled([ this.adminDrawerView(), this.partView(), this.criticalView(), this.standardView() ]);
    }

    mergeUiLayout(viewName: string, uiLayoutObj, allSavedElements: Map<string|number, TipQaUiElement>, allDefaultElements: Map<string|number, TipQaUiElement>) {
        if (uiLayoutObj[viewName]) {
            this[viewName].set(uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName](), allSavedElements, allDefaultElements));
        }
    }

    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);
        let partView = uiLayoutUtils.getViewWithoutDataSources(this.partView(), true);
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView(), true);
        let uiLayout = { "adminDrawerView": adminDrawerView, "partView": partView, "criticalView": criticalView, "standardView": standardView };
        let uiLayoutString = JSON.stringify(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getApqType().type,
            "typeRev":      this.domain.getApqType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getSortableOptionsProperties(viewName): TipUiSortableOptions {
        return {
            // 'ui-floating': true,
            // "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this[viewName]().map((i)=> {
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
                    this.updateApqType();
                }
                this.updating = false;
            }
        };
    }

    disableSortableOptions() {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsCriticalView = {
            "disabled": true
        };
        this.sortableOptionsPartView = {
            "disabled": true
        };
        this.sortableOptionsStandardView = {
            "disabled": true
        };
    }

    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties('criticalView');
        this.sortableOptionsPartView = this.getSortableOptionsProperties('partView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.apqTypeDomain && this.apqTypeDomain.isScreenReadOnly)) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        uiLayoutUtils.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeApqIdentificationFields() {
        if (this.apqsn) {
            let params: AdvProductQualityRequestDTO = {
                "apqsn":        this.apqsn,
                "businessUnit": this.userData.businessUnit};
            this.advProductQualityService.getApqData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        if (data) {
                            this.domain.setApqData(data);
                            this.domain.setApqRecord({ ...this.domain.getApqRecord(), ...this.domain.getApqRecordAdditionalInfo() });
                            this.formatStringToDate(this.domain.getApqRecord());
                            this.resetApqRecordTextAttachmentEditFlags(this.domain.getApqRecord());
                            this.domain.setHeaderInfo(this.domain.getApqRecord());
                            if (data.isApqViewOnly) {
                                this.makeScreenViewOnly();
                            }
                            this.getApqRecordForIdentification();
                            this.initializeUILayout();
                        }
                    }
                });
        } else {
            this.getApqRecordForIdentification();
            if (this.domain.isApqCreating()) {
                this.setDefaultValues();
            }
            this.initializeUILayout();
        }
    }

    setDefaultValues() {
        if (this.domain.isApqCreating()) {
            firstValueFrom(this.tipSharedService.angularDataService.getCurrentDBTime())
                .then(data => {
                    if (data.currentDate) {
                        // ✨ Update signal properly using .update()
                        this.apqRecord.update(current => ({
                            ...current,
                            apqDateCreat: frmtDateToDate(data.currentDate)
                        }));
                    }
                });

            let updates: Partial<ApqIdentificationApqRecord> = {
                apqInspector: this.userData.loginId,
                releaseNum: 0
            };

            if (this.domain.supplierRestrictionObj.supplierRestrictedWithSingleSupplier) {
                updates.apqSupplier = this.domain.supplierRestrictionObj.defaultSupplier;
                updates.siteCode = this.domain.supplierRestrictionObj.defaultSiteCode;
            }

            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                ...updates
            }));
        }
    }

    getReadOnlyApqRecordOnThisScreen() {
        return lodash.cloneDeep(this.apqRecord());
    }

    saveData(userAcceptedAllWarnings: boolean) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let apqRecordParams: ApqCreateOrUpdateRequestDTO = {
            "apqRecord":               this.getReadOnlyApqRecordOnThisScreen() as ApqRecord,
            "isCreating":              this.domain.isApqCreating(),
            "isUpdating":              this.domain.isApqUpdating(),
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "screenName":              this.name
        };
        this.formatDatesToString(apqRecordParams.apqRecord);

        this.advProductQualityService.saveOrUpdateApqRecord(apqRecordParams).subscribe(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                if (this.dmWhereUsedDataChanged && data?.apqData?.apqRecord?.apqsn) {
                    this.applyDmWhereUsedChanges(this.userData.businessUnit, "APQ", data.apqData.apqRecord.apqsn,
                        data.apqData.apqRecord.apqsn, data.apqData.apqRecord.apqPn);
                }
                let apqRecord = data?.apqData?.apqRecord ? lodash.cloneDeep(data.apqData.apqRecord) : this.domain.getApqRecord();
                this.saveCustomElementsData(apqRecord)
                	.then(() => {
                        this.saveDataCompleted(data.apqData, data.apqListRow, apqRecordParams.isCreating);
                        this.apqRecord.set(lodash.cloneDeep(this.domain.getApqRecord()));
                        if (apqRecordParams.isCreating) {
                            this.navigateToProcessing();
                        } else {
                            this.initializeUILayout();
                        }
                    });
            }
        });
    }

    validateRequiredCustomFields() {
        let viewList = [ 'criticalView', 'partView', 'standardView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    handleValidationErrors(message: string, ignoreUiElements?) {
        let errorAndWarningMessageObj = super.handleValidationErrors(message, ignoreUiElements);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
        return errorAndWarningMessageObj;
    }

    populateSupplierSiteCodes(supplierIsReadOnly) {
        if (this.apqRecord()) {
            let supplierList: string[] = [];
            let updates: Partial<ApqIdentificationApqRecord> = {
                supplierList: [],
                siteCodeList: []
            };

            if (this.userData.suppliers) {
                supplierList = lodash.cloneDeep(this.userData.suppliers);
                if (supplierIsReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (supplierList.length == 1 && isNullOrEmptyZeroAsNotNull(this.apqRecord().apqSupplier)) {
                        updates.apqSupplier = supplierList[0];
                        this.lookUpUIElementById.get('apqSupplier').isReadOnly = true;
                    } else if (supplierList.indexOf(this.userData.restrictSupplier) > -1  && isNullOrEmptyZeroAsNotNull(this.apqRecord().apqSupplier)) {
                        updates.apqSupplier = this.userData.restrictSupplier;
                    }
                }
            }
            supplierList.sort();
            updates.supplierList = supplierList.map(r => ({id: r, name: r}));

            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                ...updates
            }));

            this.updateSiteCode(this.lookUpUIElementById.has('siteCode') ? this.lookUpUIElementById.get('siteCode').isReadOnly: false);
        }
    }

    updateSiteCode(siteCodeReadOnly: boolean = false) {
        if (this.apqRecord()) {
            if (this.userData.restrictSupplier && isNullOrEmptyZeroAsNotNull(this.apqRecord().siteCode)) {
                let siteCodeList: string[] = [];
                let apqSupplier = this.apqRecord().apqSupplier;
                siteCodeList = lodash.cloneDeep(this.userData.supplierSiteCodeMap[apqSupplier]);
                let updates: Partial<ApqIdentificationApqRecord> = {};

                if (siteCodeReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.apqRecord().supplierList.length == 1 && siteCodeList.length == 1) {
                        updates.siteCode = siteCodeList[0];
                        this.lookUpUIElementById.get("siteCode").isReadOnly = true;
                    } else if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                        //Auto select default site code if there is multiple available in list
                        updates.siteCode = this.userData.restrictSupplierSite;
                    }
                }
                //Clear the sitecode on supplier number change
                if (siteCodeList && this.apqRecord().siteCode && siteCodeList.indexOf(this.apqRecord().siteCode) < 0) {
                    updates.siteCode = "";
                }
                updates.siteCodeList = siteCodeList.map(r => ({name: r, id: r}));

                // ✨ Update signal properly using .update()
                this.apqRecord.update(current => ({
                    ...current,
                    ...updates
                }));
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.apqRecord() && this.apqRecord().apqSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.apqRecord().apqSupplier
            };
            firstValueFrom(this.tipSharedService.angularDataService.getSupplierName(params))
                .then(result => result.body)
                .then(data => {
                    let siteCodeList = [];
                    if (data.siteCodeList) {
                        siteCodeList = data.siteCodeList;
                    } else if (this.apqRecord().siteCode) {
                        siteCodeList = [this.apqRecord().siteCode];
                    }
                    let updates: Partial<ApqIdentificationApqRecord> = {};
                    if (siteCodeList && this.apqRecord().siteCode && siteCodeList.indexOf(this.apqRecord().siteCode) < 0) {
                        updates.siteCode = "";
                    }
                    updates.siteCodeList = siteCodeList.map(r => ({ name: r , id: r }));

                    // ✨ Update signal properly using .update()
                    this.apqRecord.update(current => ({
                        ...current,
                        ...updates
                    }));
                });
        }
    }

    openPoNumberFindForm() {
        this.poNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm(this, false);
            })
    }

    poNumberFindFormGridClickOK(selectedRow: PoNumberFindFormEvent) {
        if (this.apqRecord() && selectedRow && selectedRow.length > 0) {
            // ✨ Update signal properly using .update() to trigger change detection
            this.apqRecord.update(current => ({
                ...current,
                apqPo: selectedRow[0].poNumber,
                apqLn: selectedRow[0].poLine,
                releaseNum: selectedRow[0].releaseNum,
                apqPn: selectedRow[0].partNumber,
                apqSupplier: selectedRow[0].supplier,
                siteCode: selectedRow[0].siteCode
            }));
            this.updateSiteCode(false);
            this.updateSupplierAndSiteCodeField(false, this.apqRecord());
            this.loadPartNumberDetails(this.apqRecord().apqPn);
            this.partNumberChanged(true);
            this.focusId = "apqPo";
            this.doFocus();
        }
    }
    openSupPartFindForm() {
        this.focusId = 'apqSupPn';
        this.alternateFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false, this.apqRecord().apqPn);
            })
    }

    openMfgPartFindForm() {
        this.focusId = 'mfgPartNumber';
        this.alternateFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false, this.apqRecord().apqPn);
            })
    }

    alternatePartGridClickOK(selectedRows: AlternatePartFindFormEvent) {
        const selectedRow = selectedRows[0];
        if (this.apqRecord()) {
            if (this.focusId == 'apqSupPn') {
                // ✨ Update signal properly using .update()
                this.apqRecord.update(current => ({
                    ...current,
                    apqSupPn: selectedRow.supplierPartNumber
                }));
                this.dataModified();
                this.focusId = "apqSupPn";
                this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                // ✨ Update signal properly using .update()
                this.apqRecord.update(current => ({
                    ...current,
                    mfgPartNumber: selectedRow.mfgPartNumber
                }));
                this.dataModified();
                this.focusId = "mfgPartNumber";
                this.doFocus();
            }
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent) {
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.partInfoFromItemMaster(selectedRow[0]);
        }
        this.partNumberChanged(true);
        this.focusId = "apqPn";
        this.doFocus();
    }

    partInfoFromItemMaster(rec) {
        if (this.apqRecord()) {
            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                apqPn: rec.partNumber,
                partDescription: rec.partDesc,
                apqPnRev: rec.partRevision,
                apqCommodity: rec.commRefNum,
                apqModelNumber: rec.modelNumber,
                apqPartCriticality: rec.partCriticalityCode,
                apqMslLevel: rec.apqMslLevel,
                productGroup: rec.partGroup,
                productSubgroup: rec.productSubgroup,
                apqDrawNum: rec.drawingNumber,
                planner: rec.partPlanner,
                apqBuyer: rec.partBuyer
            }));
        }
    }

    openProductGroupFindForm() {
        this.productGroupFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent) {
        if (this.apqRecord()) {
            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                productGroup: selectedRow[0].productGroup
            }));
            this.dataModified();
            this.focusId = "productGroup";
            this.doFocus();
        }
    }

    openProductSubGroupFindForm() {
        this.productSubGroupFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    productSubGroupFindFormGridClickOK(selectedRow: ProductSubGroupFindFormEvent) {
        if (this.apqRecord()) {
            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                productSubgroup: selectedRow[0].productSubgroup
            }));
            this.dataModified();
            this.focusId = "productSubgroup";
            this.doFocus();
        }
    }
    openContractFindForm() {
        this.contractFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent) {
        if (this.apqRecord()) {
            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                apqContract: selectedRow[0].contract,
                ...(selectedRow[0].project && { apqProject: selectedRow[0].project })
            }));
            this.dataModified();
            this.focusId = "apqContract";
            this.doFocus();
        }
    }

    projectFindForm() {
        this.projectFindFormComponent.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    projectFindFormGridClickOK(projectRowData: ProjectFindFormEvent) {
        if (this.apqRecord()) {
            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                apqProject: projectRowData[0].project
            }));
            this.populateProjectRelatedFields(projectRowData[0]);
        }
    }

    lookupProject() {
        let project = lodash.get(this, "apqRecord.apqProject", null);
        if (!isNullOrEmpty(project)) {
            let params = {
                "project":      project,
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.getProjectList(params).subscribe(data =>{
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.projectList && data.projectList.length > 0) {
                    this.populateProjectRelatedFields(data.projectList[0]);
                } else {
                    this.populateProjectRelatedFields({});
                }
            });
        } else {
            this.populateProjectRelatedFields({});
        }
    }

    populateProjectRelatedFields(projectRecord) {
        if (this.apqRecord()) {
            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                apqPriority: projectRecord.priorityRating,
                apqProjectDesc: projectRecord.projectDesc,
                ...(projectRecord.contract && { apqContract: projectRecord.contract })
            }));
            this.dataModified();
        }
    }

    openProgramFindForm() {
        let findFormParams: any = {};
        findFormParams.moduleType = "APQ";
        findFormParams.useContractToProgram = "F";
        findFormParams.contract = "";
        findFormParams.useProjectToProgram = "F";
        findFormParams.project = this.apqRecord().apqProject ? this.apqRecord().apqProject : '';
        this.programFindForm.loadComponent()
            .then(element => {
                element.showFindForm(findFormParams, false);
            })
    }

    programFindFormGridClickOK(programRowData: ProgramFindFormEvent) {
        if (this.apqRecord()) {
            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                apqProgramcode: programRowData[0].programCode
            }));
            this.dataModified();
            this.focusId = "apqProgramcode";
            this.doFocus();
        }
    }

    openCustomerFindForm(findFormFieldId: string) {
        this.focusId = findFormFieldId;
        this.customerFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent) {
        if (this.apqRecord()) {
            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                customerNumber: selectedRow[0].customer,
                customerName: selectedRow[0].customerName
            }));
            this.dataModified();
            this.doFocus();
        }
    }

    openLoginIdFindForm() {
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        // There is not work supervisor in APQ identification
        // if (this.findFormLoaded.workSupervisor) {
        //     this.apqRecord().workSupervisor = rows[0].loginId;
        //     this.findFormLoaded.workSupervisor = false;
        // } else if (this.findFormLoaded.owner) {
        // ✨ Update signal properly using .update()
        this.apqRecord.update(current => ({
            ...current,
            owner: rows[0].loginId
        }));
        this.isOwnerValid = true;
        // }
        this.dataModified();
    }

    loadPartNumberDetails(partNumber: string) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.tipSharedService.angularDataService.getItemMaster(params)).then(data => {
                if (data.body.itemMaster) {
                    this.partInfoFromItemMaster(data.body.itemMaster);
                }
            });
        }
        return Promise.resolve();
    }

    openSupplierFindForm() {
        this.supplierFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    supplierFindFormGridClickOK(supplierRowsData: SupplierFindFormEvent) {
        const supplierRowData = supplierRowsData[0];
        if (this.apqRecord()) {
            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                apqSupplier: supplierRowData.supplierNumber,
                siteCode: supplierRowData.siteCode
            }));
            this.updateSiteCode(false);
            this.focusId = "apqSupplier";
            this.doFocus();
            this.dataModified();
        }
    }

    lookupSupplier () {
        this.updateSiteCode(false);
    }

    addDataSegment() {
        this.dataSegmentFindForm.loadComponent()
            .then(element => super.addDataSegment(element))
    }

    lookupPartNumber () {
        if (this.apqRecord() && this.apqRecord().apqPn) {
            this.loadPartNumberDetails(this.apqRecord().apqPn).then(() => {
                this.partNumberChanged(true);
            });
        } else {
            this.partInfoFromItemMaster({});
            this.loadedApqPn = "";
        }
    }

    drilldownBuyer() {
        this.showInfoDrilldownFrom(this.apqRecord().apqBuyer, this.lang().PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPlanner() {
        this.showInfoDrilldownFrom(this.apqRecord().planner, this.lang().PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.apqRecord().apqSupplier, this.lang().SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.apqRecord().siteCode);
    }

    partNumberDrillDownOpen() {
        this.showInfoDrilldownFrom(this.apqRecord().apqPn, this.lang().PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    ownerDrillDownOpen() {
        this.showInfoDrilldownFrom(this.apqRecord().owner, this.lang().OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    //Author
    drilldownApqInspector() {
        this.showInfoDrilldownFrom(this.apqRecord().apqInspector, this.lang().AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }
    drilldownRevisedBy() {
        this.showInfoDrilldownFrom(this.apqRecord().whoModified, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: number, fieldData2?: string) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            this.infoDrillDownComponent.loadComponent()
                .then(element => {
                    let params: InfoDrilldownRequestDTO = {
                        "drilldownValue":  fieldData,
                        "drilldownValue2": fieldData2,
                        "businessUnit":    this.userData.businessUnit,
                        "drilldownType":   type
                    };
                    element.showInfoDrilldown(caption, params);
                });
        }
    }

    makeApqTypeValidationFieldsObject(lockField: string, validationField: string, requiredField: string, forceRequiredField: string): ApqTypeValidationField {
        return { lockField, validationField, requiredField, forceRequiredField };
    }

    getUiElementsToApqTypeValidationFields(): {[key: string]: ApqTypeValidationField} {
        return {
            "apqSummary":     this.makeApqTypeValidationFieldsObject(null, null, null, "forceApqSummary"),
            "apqPo":          this.makeApqTypeValidationFieldsObject("lockPoFld", "poNumberValidate", null, null),
            "apqLn":          this.makeApqTypeValidationFieldsObject("lockPoLineFld", null, null, null),
            "apqSupplier":    this.makeApqTypeValidationFieldsObject("lockSupplierFld", "snValidate", null, null),
            "siteCode":       this.makeApqTypeValidationFieldsObject("lockSiteCode", null, null, null),
            "apqPn":          this.makeApqTypeValidationFieldsObject("lockPnFld", "pnValidate", null, null),
            "apqContract":    this.makeApqTypeValidationFieldsObject("lockContractFld", "contractValidate", null, null),
            "apqProject":     this.makeApqTypeValidationFieldsObject("lockProjectFld", "projectValidate", null, null),
            "apqProgramcode": this.makeApqTypeValidationFieldsObject("lockProgramFld", "programValidate", null, null),
            "planner":        this.makeApqTypeValidationFieldsObject("lockPlannerFld", null, null, null),
            "apqBuyer":       this.makeApqTypeValidationFieldsObject("lockBuyerFld", null, null, null),
            "customerNumber": this.makeApqTypeValidationFieldsObject("lockCustomerNumber", "customerNumberValidate", null, null),
            "customerName":   this.makeApqTypeValidationFieldsObject("lockCustomerName", "customerNameValidate", null, null)
        };
    }

    // ✨ Computed signal builder methods - return fresh arrays with current apqRecord reference
    buildAdminDrawerView(): TipQaUiElement[] {
        let adminDrawerView: TipQaUiElement[] =  [
            {
                "id":                      "apqProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqProjectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
            {
                "id":                      "customerName",
                "elementType":             "mixedcasesearchableinputnouserentry",
                "displayLabelID":          "CUSTOMER_NAME",
                "isVisible":               true,
                "isReadOnly":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "customerName",
                "ngClickEvent":            this.openCustomerFindForm.bind(this, "customerName"),
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "maxlength":               80,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER_NAME"
            }
        ];
        return adminDrawerView;
    }

    buildCriticalView(): TipQaUiElement[] {
        return [
            {
                "id":                      "apqSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "APQ_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "maxlength":               255,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqSummary",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isSummaryElement":        true,
                "helpdoc_key":             "SUMMARY"
            },
            {
                "id":                      "apqPo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqPo",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngClickEvent":        this.openPoNumberFindForm.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "apqLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqLn",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_LINE_NUMBER",
                "integerLen":              10,
                "floatLen":                0
            },
            {
                "id":                      "releaseNum",
                "elementType":             "number",
                "displayLabelID":          "RELEASE_NUM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.apqRecord(),
                "bindValue":               "releaseNum",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "minimum":                 0,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER",
                "numMaxValue":             9999999999,
                "numMinValue":             0
            },
            {
                "id":                      "apqSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqSupPn",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngClickEvent":        this.openSupPartFindForm.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                      "apqSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqSupplier",
                "dropdownselection":       "supplierList",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngClickEvent":        this.openSupplierFindForm.bind(this),
                "ngBlurEvent":          this.lookupSupplier.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEvent": this.supplierDrillDownOpen.bind(this),
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSource": this.apqRecord(),
                "bindValue":               "siteCode",
                "dropdownselection":       "siteCodeList",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "apqDateCreat",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqDateCreat",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_AWARE"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MFG_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "mfgPartNumber",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngClickEvent":        this.openMfgPartFindForm.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MANUFACTURING_PART_NUMBER"
            }
        ];
    }

    buildPartView(): TipQaUiElement[] {
        return [
            {
                "id":                      "apqPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqPn",
                "ngClickEvent":        this.openPartNumberFindForm.bind(this),
                "ngChangeEvent":       this.partNumberChanged.bind(this, false),
                "ngBlurEvent":         this.lookupPartNumber.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEvent": this.partNumberDrillDownOpen.bind(this),
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                      "partDescription",
                "elementType":             "input",
                "displayLabelID":          "PART_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.38
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "partDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "apqPnRev",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqPnRev",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "apqCommodity",
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.44
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqCommodity",
                "maxlength":               81,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "apqModelNumber",
                "elementType":             "input",
                "displayLabelID":          "END_USE_PART_MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.47
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqModelNumber",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id":                      "apqPartCriticality",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.50
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqPartCriticality",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_CRITICALITY"
            },
            {
                "id":                      "apqMslLevel",
                "elementType":             "input",
                "displayLabelID":          "MOISTURE_SENSITIVITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.53
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqMslLevel",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MOISTURE_SENSITIVITY_LVL"
            },
            {
                "id":                      "productGroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_GROUP",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.apqRecord(),
                "bindValue":               "productGroup",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngClickEvent":        this.openProductGroupFindForm.bind(this),
                "maxlength":               16,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRODUCT_GROUP"
            },
            {
                "id":                      "productSubgroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_SUB_GROUP",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.apqRecord(),
                "bindValue":               "productSubgroup",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngClickEvent":        this.openProductSubGroupFindForm.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRODUCT_SUB_GROUP"
            },
            {
                "id":                      "alternate",
                "elementType":             "input",
                "displayLabelID":          "ALTERNATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.apqRecord(),
                "bindValue":               "alternate",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ALTERNATE"
            }
        ];
    }

    buildStandardView(): TipQaUiElement[] {
        return [
            {
                "id":                      "apqContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqContract",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngClickEvent":        this.openContractFindForm.bind(this),
                "maxlength":               130,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "apqProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqProject",
                "ngClickEvent":        this.projectFindForm.bind(this),
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngBlurEvent":         this.lookupProject.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "apqPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqPriority",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "apqProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqProgramcode",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngClickEvent":        this.openProgramFindForm.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "apqDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.63
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqDrawNum",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_NUMBER"
            },
            {
                "id":                      "apqDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqDrawRev",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_REVISION"
            },
            {
                "id":                      "planner",
                "elementType":             "input",
                "displayLabelID":          "PLANNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "planner",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownPlanner.bind(this),
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLANNER"
            },
            {
                "id":                      "apqBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqBuyer",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownBuyer.bind(this),
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "BUYER"
            },
            {
                "id":                      "apqInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0006.07
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "apqInspector",
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownApqInspector.bind(this),
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "AUTHOR"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownRevisedBy.bind(this),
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
                "dataSource": this.apqRecord(),
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource": this.apqRecord(),
                "bindValue":               "customerNumber",
                "ngClickEvent":            this.openCustomerFindForm.bind(this, "customerNumber"),
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "ngBlurEvent":             () => populateCustomerName(this.apqRecord(), this.angularDataService),
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                      "salesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUM",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "salesOrderNumber",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SALES_ORDER_NUMBER"
            },
            {
                "id":                      "salesOrderLineNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_LINE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource": this.apqRecord(),
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEvent":       this.tipUiDataModified.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             'SALES_ORDER_LINE_ITEM'
            }
        ];
    }

    // ✨ Build UI element arrays once during initialization (preserves custom elements)
    defaultUiFields() {
        // Build all view arrays with current apqRecord reference
        this.adminDrawerView.set(this.buildAdminDrawerView());
        this.criticalView.set(this.buildCriticalView());
        this.partView.set(this.buildPartView());
        this.standardView.set(this.buildStandardView());

        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.apqTypeDomain && this.apqTypeDomain.isScreenReadOnly)) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView());
            uiLayoutUtils.disableValidationIcons(this.criticalView());
            uiLayoutUtils.disableValidationIcons(this.partView());
            uiLayoutUtils.disableValidationIcons(this.standardView());
        }
        if (this.isFromUIConfig && this.apqTypeDomain) {
            [ ...this.criticalView(),
                ...this.partView(),
                ...this.standardView(),
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.apqTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.apqTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    getDefaultContacts( apqRecord) {
        if ( apqRecord && apqRecord.apqSupplier ) {
            let params = {
                "supplier":     apqRecord.apqSupplier,
                "siteCode":     isNullOrEmpty( apqRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : apqRecord.siteCode,
                "businessUnit": apqRecord.businessUnit
            };
            this.advProductQualityService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.defaultContacts = [];
                    if (data.contactList.length > 0) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    partNumberChanged(shouldDoFlowOver: boolean): void {
        this.dmWhereUsedDataChanged = true;
        this.dataModified();

        if(shouldDoFlowOver) {
            this.flowOverCustomElementFromItemMaster();
        }
    }

    flowOverCustomElementFromItemMaster(): void {
        if (this.apqRecord() && this.apqRecord().apqPn && this.apqRecord().apqPn != this.loadedApqPn) {
            this.handleFlowableCustomElementFromItemMaster(this.apqRecord().apqPn);
            this.loadedApqPn = this.apqRecord().apqPn;
        }
    }

    handleFlowableCustomElementFromItemMaster(partNumber) {
        let params = {
            "partNumber":                  partNumber,
            "businessUnit":                this.userData.businessUnit,
            "fetchFlowableCustomElements": true
        };
        this.tipSharedService.angularDataService.getItemMaster(params).subscribe(data => {
            if (data.body.message) {
               this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.body.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.body.itemMaster && data.body.flowableCustomElements && data.body.flowableCustomElements.length > 0) {
                this.flowItemMasterCustomDataToApqRec(data.body.flowableCustomElements);
            }
        });
    }

    flowItemMasterCustomDataToApqRec(flowableCustomElementsData) {
        let customElementIdArray = [];
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                    customElementIdArray.push(this.lookUpUIElementById.get(key).elementId);
                }
            }
        }

        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => customElementIdArray.includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, true, true);
    }

    loadPOAndAssociatedDetails(shouldDisplayValidation: boolean) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "poNumber":     isNullOrEmptyString(this.apqRecord().apqPo) ? this.apqRecord().apqPo : (this.apqRecord().apqPo).toUpperCase(),
            "poLine":       this.apqRecord().apqLn,
            "releaseNum":   this.apqRecord().releaseNum
        };
        this.advProductQualityService.validatePO(params)
            .subscribe(data => {
                let message = data.message;
                if (message && shouldDisplayValidation) {
                    if (message.indexOf("exception") >= 0) {
                        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.poValidationFailure();
                    } else {
                        this.clearPartNumberAndRelatedFields();

                        if (this.domain.getApqType().poNumberValidate === 'L') {
                            this.warningMessage = this.lang()[message] + " " + this.lang().WOULD_YOU_LIKE_TO_CONTINUE;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.poValidationSuccess(data);
                                    } else {
                                        this.poValidationFailure();
                                    }
                                });
                        } else {
                            this.warningMessage = this.lang()[message] + " " + this.lang().PLEASE_ENTER_CORRECT_INFO;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.poValidationFailure();
                        }
                    }
                } else {
                    this.poValidationSuccess(data);
                }
            });
    }

    poValidationFailure(): void {
        this.updateSupplierAndSiteCodeField();
    }

    poValidationSuccess(data: PartNumberResponseDTO) {
        this.updateSupplierAndSiteCodeField(false, data);
        this.updateSiteCode(false);
        if (data.partNumber && data.partNumber !== this.apqRecord().apqPn) {
            // ✨ Update signal properly using .update()
            this.apqRecord.update(current => ({
                ...current,
                apqPn: data.partNumber
            }));
            this.loadedApqPn = this.apqRecord().apqPn;
            this.loadPartNumberDetails(this.apqRecord().apqPn);
            this.partNumberChanged(true);
        }
    }

    setSupplierAndSiteCodeReadOnly(isFirstCall: boolean = false, isInvalidPoForSupplierRestricted: boolean = false) {
        this.isSupplierAndSiteCodeReadOnly(isFirstCall, isInvalidPoForSupplierRestricted).then(isFieldReadOnly => {
			if (this.lookUpUIElementById?.has("apqSupplier")) {
				this.lookUpUIElementById.get("apqSupplier").isReadOnly = (isFieldReadOnly || this.domain.getApqType()?.lockSupplierFld == 'T');
			}
			if (this.lookUpUIElementById?.has("siteCode")) {
				this.lookUpUIElementById.get("siteCode").isReadOnly = (isFieldReadOnly || this.domain.getApqType()?.lockSiteCode == 'T') ;
			}
		});
    }

    validatePoValues(): boolean {
        return (this.apqRecord()?.apqPo && this.apqRecord().apqLn != null && this.apqRecord().releaseNum != null);
    }

    clearPartNumberAndRelatedFields() {
        // ✨ Update signal properly using .update()
        this.apqRecord.update(current => ({
            ...current,
            apqPn: "",
            partDescription: "",
            mfgPartNumber: "",
            apqCommodity: "",
            apqPnRev: "",
            apqMslLevel: "",
            apqBuyer: "",
            apqModelNumber: "",
            apqPartCriticality: "",
            apqDrawNum: ""
        }));
        this.loadedApqPn = this.apqRecord().apqPn;
        this.updateSupplierAndSiteCodeField();
    }

    lookUpPODetails() {
        if (this.isPoValuesUpdated()) {
            if (this.validatePoValues()) {
                this.loadPOAndAssociatedDetails(["V", "N", "L"].includes(this.domain.getApqType()?.poNumberValidate));
            } else {
                this.updateSupplierAndSiteCodeField();
            }
        }
    }

    lookUpPODetailsBeforeUpdate() {
        this.originalPONumber = this.apqRecord().apqPo;
        this.originalPOLineNumber = this.apqRecord().apqLn;
        this.originalReleaseNumber = this.apqRecord().releaseNum;
    }

    isPoValuesUpdated(): boolean {
        return (this.apqRecord().apqPo != this.originalPONumber || this.apqRecord().apqLn != this.originalPOLineNumber || this.apqRecord().releaseNum != this.originalReleaseNumber);
    }

    isValidSupplierAndPoNumberCombination(isInvalidPoForSupplierRestricted: boolean = false): boolean {
        if(this.domain.supplierRestrictionObj.supplierRestricted) {
            return !isInvalidPoForSupplierRestricted;
        }
        return !isNullOrEmptyZeroAsNotNull(this.apqRecord().apqSupplier);
    }

    isSupplierAndSiteCodeReadOnly(needValidationCheck: boolean = false, isInvalidPoForSupplierRestricted: boolean = false) {
        if(!needValidationCheck) {
			return Promise.resolve((this.validatePoValues() && this.isValidSupplierAndPoNumberCombination(isInvalidPoForSupplierRestricted)) ||
			this.readOnlyBasedOnSupplier("apqSupplier") || this.isIdentificationViewOnly());
		} else {
			return this.isValidPo().then(isValidPoNumber => {
				if((this.validatePoValues() && isValidPoNumber) ||
				this.readOnlyBasedOnSupplier("apqSupplier") || this.isIdentificationViewOnly() ) {
					return true;
				} else {
					return false;
				}
			})
		}
    }

    isValidPo(): Promise<boolean> {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "poNumber":     isNullOrEmptyString(this.apqRecord().apqPo) ? this.apqRecord().apqPo : (this.apqRecord().apqPo).toUpperCase(),
            "poLine":       this.apqRecord().apqLn,
            "releaseNum":   this.apqRecord().releaseNum
        };
        let isValidPoNumber = true;
        return firstValueFrom(this.advProductQualityService.validatePO(params))
            .then(data => {
                if(isNullOrEmptyZeroAsNotNull(data.supplier)) {
                    isValidPoNumber = false;
                }
                return isValidPoNumber;
            })

    }

    updateSupplierAndSiteCodeField(isFirstCall: boolean = false, data?: any) {
		let isInvalidPoForSupplierRestricted: boolean = false;
        let apqSupplier = "";
        if(!isNullOrEmptyZeroAsNotNull(data?.apqSupplier)) {
            apqSupplier = data?.apqSupplier;
        } else if(!isNullOrEmptyZeroAsNotNull(data?.supplier)) {
            apqSupplier = data?.supplier;
        }

        // ✨ Update signal properly using .update()
        if((!isNullOrEmptyZeroAsNotNull(apqSupplier) && this.domain.supplierRestrictionObj.supplierRestricted) || !this.domain.supplierRestrictionObj.supplierRestricted) {
            this.apqRecord.update(current => ({
                ...current,
                apqSupplier: apqSupplier,
                siteCode: !isNullOrEmptyZeroAsNotNull(data?.siteCode) ? data?.siteCode : ""
            }));
        } else {
            this.apqRecord.update(current => ({
                ...current,
                apqSupplier: this.userData.restrictSupplier,
                siteCode: this.userData.restrictSupplierSite
            }));
            isInvalidPoForSupplierRestricted = true;
        }
		this.setSupplierAndSiteCodeReadOnly(isFirstCall, isInvalidPoForSupplierRestricted);
	}

}

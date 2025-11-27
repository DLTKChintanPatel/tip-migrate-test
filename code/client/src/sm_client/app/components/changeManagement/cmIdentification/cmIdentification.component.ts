import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import lodash from "lodash";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipQaDropDownSelectOptions, TipQaUiElement, TipQaUiElementId } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableComponent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipValidationTypeInfoComponent } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";
import { ChangeManagementService } from "../changeManagement.svc";
import { CmIdentificationService } from "./cmIdentification.svc";
import $log from 'hlog';
import { CmCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmCreateOrUpdateRequestDTO.model";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { CmRecord } from "src/sm_client/app/common/dataservice/domain/cmRecord.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { PoNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { AlternatePartFindFormComponent, AlternatePartFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { FindFormProjectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { ChangemanagementCommonController } from "../changeManagementCommon.controller";
import { ChangeManagementDomain, ExtendedCmRecord } from "../changeManagement.domain";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { CmTypeDomain } from "../../changeManagement/cmAdministration/cmModuleSetup/cmType/cmType.domain";
import { map } from "rxjs/operators";
import { GProject } from "src/sm_client/app/common/dataservice/domain/gProject.model";
import { populateCustomerName } from "src/sm_client/app/utils/customerUtils";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { PartNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/partNumberResponseDTO.model";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component"; // BUG 2489548
interface CmIdentificationCmRecord extends ExtendedCmRecord {
    supplierList?: string[],
    siteCodeList?: string[],
}
type CmTypeFieldConfigs = { lockField: string; validationField: string; requiredField: string; forceRequiredField: string; canFlowOverField: string; }

@Component({
    selector: 'cm-identification',
    templateUrl: './cmIdentification.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipZoomMemoFormComponent,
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
        TipInfoDrilldownComponent,
        DataSegmentFindFormComponent,
        TipAdminUiDrawerComponent,
        TipAttachmentBarComponent,
        TipQaUiComponent,
        TipUiSortableComponent,
        TipValidationTypeInfoComponent
    ]
})
export class CmIdentificationComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {

    criticalView: TipQaUiElement[] = [];
    partView: TipQaUiElement[] = [];
    standardView: TipQaUiElement[] = [];
    referenceDocView: TipQaUiElement[] = [];
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsPartView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    sortableOptionsReferenceDocView: TipUiSortableOptions;
    cmRecord: CmIdentificationCmRecord;
    receiving: boolean;
    updating: boolean;
    warningMessage: string;
    originalPONumber: string;
    originalPOLineNumber: number;
    originalReleaseNumber: number;
    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.poNumberFindForm.componentSetter(element);
    }
    alternateFindForm = new LazyLoadedChildHelper<AlternatePartFindFormComponent>();
    @ViewChild(AlternatePartFindFormComponent) set alternateFindFormInit(element: AlternatePartFindFormComponent) {
        this.alternateFindForm.componentSetter(element);
    }
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    @ViewChild(ProductGroupFindFormComponent) set productGroupFindFormInit(element: ProductGroupFindFormComponent) {
        this.productGroupFindForm.componentSetter(element);
    }
    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    @ViewChild(ProductSubGroupFindFormComponent) set productSubGroupFindFormInit(element: ProductSubGroupFindFormComponent) {
        this.productSubGroupFindForm.componentSetter(element);
    }
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }
    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindFormComponent.componentSetter(element);
    }
    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindForm.componentSetter(element);
    }
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element);
    }
    @ViewChild(TipAdminUiDrawerComponent) set adminUiDrawerInit(element: TipAdminUiDrawerComponent) {
        if(element) {
            element.handleAdminUIPaneOpenClose('CMIdentificationParentId', false);
        }
    }
    @ViewChild("attachmentGrpForCm") attachmentGrpForCm: TipAttachmentBarComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent; // BUG 2489548: Enable expand functionality
    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;


    isOwnerValid: boolean;
    loadedPartNumber: string;

    constructor( public domain: ChangeManagementDomain, public tipSharedService: TipSharedService, public cmIdentificationService: CmIdentificationService,
        public notificationService: NotificationService, public changeManagementService: ChangeManagementService, public cmTypeDomain: CmTypeDomain, router: Router) {
        super('cmIdentification', domain, tipSharedService, notificationService, changeManagementService, router);
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("cmsn"))  {
            let cmsn = url.searchParams.get("cmsn");
            if (cmsn) {
                this.cmsn = Number.parseInt(cmsn);
            }
        } else {
            this.cmsn = this.uiRouter.globals.params.cmsn;
        }
        this.isFromUIConfig = false;
        this.domain.currentTab = this.name;
    }

    ngOnInit(): void {
        super.onInit();
        if (this.navigationService.getCurrentState().name?.includes('cmtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.cmRecord = {};
            this.loadedPartNumber = "";
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
        }

        this.subscribeToEventQueueService(this.domain, "CREATE_CM", () => {
            this.initializeCmIdentificationFields();
        });

        this.subscribeToEventQueueService(this.domain, "MAKE_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_CM", () => {
            this.saveData(false);
        });

        this.subscribeToEventQueueService(this.domain, "CM_RECORD_CHANGED", () => {
            this.subscribeForRecordLockNotification();
            this.initializeCmIdentificationFields();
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
        this.initializeCmIdentificationFields();
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "cmTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    initializeUILayout() {
        this.loadUILayoutIdentification().then(() => {
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.partView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.referenceDocView);
            if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
                uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
                uiLayoutUtils.disableValidationIcons(this.criticalView);
                uiLayoutUtils.disableValidationIcons(this.partView);
                uiLayoutUtils.disableValidationIcons(this.standardView);
                uiLayoutUtils.disableValidationIcons(this.referenceDocView);
            }
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            if (this.isFromUIConfig) {
                this.cmRecord = {};
                this.loadedPartNumber = "";
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.cmRecord);
            }
            if (this.isIdentificationViewOnly()) {
                this.setScreenViewOnly();
            }
            if (this.userData.restrictSupplier && !this.isFromUIConfig) {
                this.getDefaultContacts(this.cmRecord);
            }
            this.populateSupplierSiteCodes(lodash.get(this, "lookUpUIElementById.cmSupplier.isReadOnly", false));
            this.setSupplierAndSiteCodeReadOnly(true);
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.partView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.referenceDocView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isIdentificationViewOnly(): boolean {
        return this.isFromUIConfig || this.isScreenReadOnly() || this.cmRecord.cmStatus != 'NEW';
    }

    getCmRecordForIdentification() {
        let promise = Promise.resolve();
        if (this.cmsn) {
            let params = {
                "cmsn":         this.cmsn,
                "businessUnit": this.userData.businessUnit
            };
            promise = firstValueFrom(this.getCmData(params)).then(data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.cmRecord ) {
                    this.domain.setCmRecord(data.cmRecord);
                    this.domain.setCmType(data.cmType);
                    this.domain.getCmRecordAdditionalInfo();
                    this.setCmDataInScreen(data);
                    this.cmRecord = lodash.cloneDeep(this.domain.getCmRecord());
                    this.loadedPartNumber = this.cmRecord.cmPn;
                }
            });
        } else {
            this.cmRecord = lodash.cloneDeep(this.domain.getCmRecord() ? this.domain.getCmRecord() : {});
            this.loadedPartNumber = this.cmRecord.cmPn;
        }
        return promise;
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.criticalView, this.partView, this.standardView, this.referenceDocView ];
    }

    /** Disable and enable field based on CM type */
    enableDisableField(): void {
        if (!objectIsEmpty(this.domain.getCmType())) {
            let uiElementsFieldConfigs = this.getUiElementsToCmTypeFields();
            let uiElementsKey = Object.keys(uiElementsFieldConfigs);
            uiElementsKey.forEach(elementId => {
                let fieldConfig = uiElementsFieldConfigs[elementId];
                let lockFieldValue = this.domain.getCmType()[fieldConfig.lockField];
                let validateFieldValue = this.domain.getCmType()[fieldConfig.validationField] ?
                    this.domain.getCmType()[fieldConfig.validationField] : "O";
                let requiredFieldValue = this.domain.getCmType()[fieldConfig.requiredField];
                let forceRequiredValue = this.domain.getCmType()[fieldConfig.forceRequiredField];
                let flowOverValue = this.domain.getCmType()[fieldConfig.canFlowOverField];

                this.setElementState(elementId, lockFieldValue, validateFieldValue, requiredFieldValue, forceRequiredValue, flowOverValue);
            });
        }
    }

    setElementState(element: TipQaUiElementId, readOnlyValue, validateValue: string, isRequired: string, forceRequired: string, flowOver: string): void {
        let uiElement = this.lookUpUIElementById.get(element);
        if (!uiElement) {
            return;
        }
        uiElement.isReadOnly = this.isTrueValue(readOnlyValue) || this.readOnlyBasedOnSupplier(element) || this.defaultReadOnlyField(element);
        uiElement.validationType = validateValue;
        uiElement.isRequired = (validateValue == 'V' || this.isTrueValue(isRequired) || this.isTrueValue(forceRequired));
        uiElement.isLocked = this.isTrueValue(readOnlyValue);
        uiElement.forceRequired = this.isTrueValue(forceRequired);
        uiElement.canFlowOver = this.isTrueValue(flowOver);
    }

    setElementReadOnlyBasedOnOtherFactors(uiElement): void {
        if (uiElement.id == "cmSupplier" || uiElement.id == "siteCode") {
            uiElement.isReadOnly = this.userData.restrictSupplier ? true : uiElement.isReadOnly;
        }
    }

    readOnlyBasedOnSupplier(element: string|number) {
        if (!lodash.get(this.domain,"supplierRestrictionObj.supplierRestricted", null)) {
            return false;
        }
        let supplierFieldId = [ "cmSupplier" ];
        let disableWhenSupRestricted = [ "siteCode", "cmContract", "cmProject", "customerNumber", "customerName" ];
        const elementStr = "" + element;
        if ((supplierFieldId.includes(elementStr) && !this.domain?.supplierRestrictionObj?.hasMultipleSupplier)
            || disableWhenSupRestricted.includes(elementStr) ) {
            return true;
        }
        return false;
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
            this.updateCustomElementsValidations();
            this.cmTypeDomain.recordEdited = true;
            this.cmTypeDomain.saveDataDisable = false;
            let uiElementsToCmTypeFields = this.getUiElementsToCmTypeFields();
            let uiElements = Object.keys(uiElementsToCmTypeFields);
            uiElements.forEach(elementId => {
                let fields = uiElementsToCmTypeFields[elementId];
                if (fields.lockField) {
                    this.domain.getCmType()[fields.lockField] = this.lookUpUIElementById.get(elementId).isLocked ? "T" : "F";
                }
                if (fields.validationField) {
                    this.domain.getCmType()[fields.validationField] = this.lookUpUIElementById.get(elementId).validationType;
                }
                if (fields.forceRequiredField) {
                    this.domain.getCmType()[fields.forceRequiredField] = this.lookUpUIElementById.get(elementId).forceRequired ? "T" : "F";
                }
                if(fields.canFlowOverField) {
                    this.domain.getCmType()[fields.canFlowOverField] = this.lookUpUIElementById.get(elementId).canFlowOver ? "T" : "F";
                }
            });
            this.setIsRequiredBasedOnPoNumber(this);
        }
    }

    setIsRequiredBasedOnPoNumber(self): void {
        self.lookUpUIElementById.get("cmPo").isRequired = self.domain.getCmType().poNumberValidate == 'V';
        self.lookUpUIElementById.get("cmLn").isRequired = self.domain.getCmType().poNumberValidate == 'V';
        self.lookUpUIElementById.get("releaseNum").isRequired = self.domain.getCmType().poNumberValidate == 'V';
    }

    loadUILayoutIdentification() {
        this.defaultUiFields();
        if (!objectIsEmpty(this.domain.getCmType()) && this.domain.getCmType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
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
                            $log.info("Loading custom layout from server");
                            this.processUILayoutString(uiLayoutObj);
                        }
                    } else {
                        if (result && result.message) {
                            $log.warn("Error from server on uiLoad: ", result.message);
                        }
                    }
                });
            });
        }
        return Promise.resolve();
    }

    processUILayoutString(uiLayoutObj): void {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.partView, uiLayoutObj.criticalView, uiLayoutObj.standardView, uiLayoutObj.referenceDocView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView, this.partView, this.criticalView, this.standardView, this.referenceDocView ]);
        let viewList: string[] = [ 'adminDrawerView', 'partView', 'criticalView', 'standardView', 'referenceDocView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName: string, uiLayoutObj: TipQaUiElement[], allSavedElements: Map<string|number, TipQaUiElement>,
        allDefaultElements: Map<string|number, TipQaUiElement>): void {
        if (uiLayoutObj[viewName]) {
            this[viewName] = uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
    }

    saveConfiguration(): void {
        this.updateRecordsToElementsRelation();
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);
        let partView = uiLayoutUtils.getViewWithoutDataSources(this.partView, true);
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView, true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView, true);
        let referenceDocView = uiLayoutUtils.getViewWithoutDataSources(this.referenceDocView, true);
        let uiLayout = { "adminDrawerView": adminDrawerView, "partView": partView, "criticalView": criticalView, "standardView": standardView, "referenceDocView": referenceDocView };
        let uiLayoutString = JSON.stringify(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getCmType().type,
            "typeRev":      this.domain.getCmType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getSortableOptionsProperties(viewName): TipUiSortableOptions {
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
        this.sortableOptionsCriticalView = {
            "disabled": true
        };
        this.sortableOptionsPartView = {
            "disabled": true
        };
        this.sortableOptionsStandardView = {
            "disabled": true
        };
        this.sortableOptionsReferenceDocView = {
            "disabled": true
        };
    }

    initUISortingOptions(): void {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties('criticalView');
        this.sortableOptionsPartView = this.getSortableOptionsProperties('partView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        this.sortableOptionsReferenceDocView = this.getSortableOptionsProperties('referenceDocView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly(): void {
        uiLayoutUtils.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeCmIdentificationFields(): void {
        this.getCmRecordForIdentification().then(()=>{
            if (this.domain.isCmCreating) {
                this.setDefaultValues();
            }
            this.initializeUILayout();
        });
    }

    setDefaultValues(): void {
        if (this.domain.isCmCreating) {
            this.angularDataService.getCurrentDBTime()
                .subscribe(data => {
                    if (data.currentDate) {
                        this.cmRecord.cmDateCreat = frmtDateToDate(data.currentDate);
                    }
                });
            this.cmRecord.cmInspector = this.userData.loginId;
            this.cmRecord.releaseNum = 0;
        }
    }

    getReadOnlyCmRecordOnThisScreen() : ExtendedCmRecord {
        return lodash.cloneDeep(this.cmRecord);
    }

    saveData(userAcceptedAllWarnings): void {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let cmRecordParams: CmCreateOrUpdateRequestDTO = {
            "cmRecord":                this.getReadOnlyCmRecordOnThisScreen() as CmRecord,
            "isCreating":              this.domain.isCmCreating,
            "isUpdating":              this.domain.isCmUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "screenName":              this.name
        };
        this.formatDatesToString(cmRecordParams.cmRecord);

        this.changeManagementService.saveOrUpdateCmRecord(cmRecordParams).subscribe(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrorsForIdentification(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                if (this.dmWhereUsedDataChanged && data?.cmData?.cmRecord?.cmsn) {
                    this.applyDmWhereUsedChanges(this.userData.businessUnit, "CM", data.cmData.cmRecord.cmsn,
                        data.cmData.cmRecord.cmsn, data.cmData.cmRecord.cmPn);
                }
                this.saveDataCompleted(data.cmData, data.cmListRow, cmRecordParams.isCreating);
                this.domain.doNotCheckRecordLockStatus = true;
                this.subscribeForRecordLockNotification();
                this.cmRecord = lodash.cloneDeep(this.domain.getCmRecord());
                this.loadedPartNumber = this.cmRecord.cmPn;
                this.saveCustomElementsData(this.domain.getCmRecord())
                    .then(() => {
                        if (cmRecordParams.isCreating) {
                            this.navigateToProcessing();
                        } else {
                            this.initializeUILayout();
                        }
                    });
            }
        });
    }

    validateRequiredCustomFields() {
        let viewList = [ 'criticalView', 'partView', 'standardView', 'referenceDocView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    handleValidationErrorsForIdentification(message: string): void {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
    }

    populateSupplierSiteCodes(supplierIsReadOnly): void {
        if (this.cmRecord) {
            this.cmRecord.supplierList = [];
            this.cmRecord.siteCodeList = [];
            if (this.userData.suppliers ) {
                this.cmRecord.supplierList = lodash.cloneDeep(this.userData.suppliers);
                if (supplierIsReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.cmRecord.supplierList.length == 1 && this.isNullOrEmptyZeroAsNotNull(this.cmRecord.cmSupplier)) {
                        this.cmRecord.cmSupplier = this.cmRecord.supplierList[0];
                        this.lookUpUIElementById.get("cmSupplier").isReadOnly = true;
                    } else if (this.cmRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1
                                    && isNullOrEmpty(this.cmRecord.cmSupplier)) {
                        this.cmRecord.cmSupplier = this.userData.restrictSupplier;
                    }
                }
            }
            this.cmRecord.supplierList.sort();
            this.updateSiteCode(this.lookUpUIElementById.has('siteCode') ? this.lookUpUIElementById.get('siteCode').isReadOnly: false);
        }
    }

    updateSiteCode(siteCodeReadOnly): void {
        if (this.cmRecord) {
            if (this.userData.restrictSupplier && isNullOrEmpty(this.cmRecord.siteCode)) {
                this.cmRecord.siteCodeList = [];
                let cmSupplier = this.cmRecord.cmSupplier;
                this.cmRecord.siteCodeList = lodash.cloneDeep(this.userData.supplierSiteCodeMap[cmSupplier]);
                if (siteCodeReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.cmRecord.supplierList.length == 1 && this.cmRecord.siteCodeList.length == 1) {
                        this.cmRecord.siteCode = this.cmRecord.siteCodeList[0];
                        this.lookUpUIElementById.get("siteCode").isReadOnly = true;
                    } else if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                        //Auto select default site code if there is multiple available in list
                        this.cmRecord.siteCode = this.userData.restrictSupplierSite;
                    }
                }
                //Clear the sitecode on supplier number change
                if (this.cmRecord.siteCodeList && this.cmRecord.siteCode && this.cmRecord.siteCodeList.indexOf(this.cmRecord.siteCode) < 0) {
                    this.cmRecord.siteCode = "";
                }
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes(): void {
        if (this.cmRecord && this.cmRecord.cmSupplier) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.cmRecord.cmSupplier
            };
            firstValueFrom(this.tipSharedService.angularDataService.getSupplierName(params))
                .then(result => result.body)
                .then(data => {
                    let siteCodeList = [];
                    if (data.siteCodeList) {
                        siteCodeList = data.siteCodeList;
                    } else if (this.cmRecord.siteCode) {
                        siteCodeList = [this.cmRecord.siteCode];
                    }
                    if (siteCodeList && this.cmRecord.siteCode && siteCodeList.indexOf(this.cmRecord.siteCode) < 0) {
                        this.cmRecord.siteCode = "";
                    }
                    this.cmRecord.siteCodeList = siteCodeList;
                });
        }
    }

    openPoNumberFindForm(): void {
        this.poNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm(this, false);
            })
    }

    poNumberFindFormGridClickOK(selectedRow) {
        if (this.cmRecord) {
            this.cmRecord.cmPo = selectedRow[0].poNumber;
            this.cmRecord.cmLn = selectedRow[0].poLine;
            this.cmRecord.releaseNum = selectedRow[0].releaseNum;
            this.cmRecord.cmPn = selectedRow[0].partNumber;
            this.cmRecord.cmSupplier = selectedRow[0].supplier;
            this.cmRecord.siteCode = selectedRow[0].siteCode;
            this.updateSiteCode(false);
            this.updateSupplierAndSiteCodeField(false, selectedRow[0]);
            this.loadPartNumberDetails(this.cmRecord.cmPn);
            this.partNumberChanged();
            this.focusId = "cmPo";
            this.doFocus();
        }
    }

    openSupPartFindForm(): void {
        this.focusId = 'cmSupPn';
        this.alternateFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false, this.cmRecord.cmPn);
            })
    }

    openMfgPartFindForm(): void {
        this.focusId = 'mfgPartNumber';
        this.alternateFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false, this.cmRecord.cmPn);
            })
    }

    alternatePartGridClickOK (selectedRows: AlternatePartFindFormEvent): void {
        const selectedRow = selectedRows[0];
        if (this.cmRecord) {
            if (this.focusId == 'cmSupPn') {
                this.cmRecord.cmSupPn = selectedRow.supplierPartNumber;
                this.dataModified();
                this.focusId = "cmSupPn";
                this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                this.cmRecord.mfgPartNumber = selectedRow.mfgPartNumber;
                this.dataModified();
                this.focusId = "mfgPartNumber";
                this.doFocus();
            }
        }
    }

    openPartNumberFindForm(): void {
        this.partNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent): void {
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.partInfoFromItemMaster(selectedRow[0]);
        }
        this.partNumberChanged();
        this.focusId = "cmPn";
        this.doFocus();
    }

    partInfoFromItemMaster(rec): void {
        if (this.cmRecord) {
            this.cmRecord.cmPn = rec.partNumber;
            this.cmRecord.partDescription = rec.partDesc;
            this.cmRecord.cmPnRev = rec.partRevision;
            this.cmRecord.cmCommodity = rec.commRefNum;
            this.cmRecord.cmModelNumber = rec.modelNumber;
            this.cmRecord.cmPartCriticality = rec.partCriticalityCode;
            this.cmRecord.cmMslLevel = rec.mslLevel;
            this.cmRecord.productGroup = rec.prodGroup;
            this.cmRecord.productSubgroup = rec.productSubgroup;
            this.cmRecord.cmDrawNum = rec.drawingNumber;
            this.cmRecord.cmDrawRev =  ""; //Clear drawing revision when drawing number changes
            this.cmRecord.planner = rec.partPlanner;
            this.cmRecord.cmBuyer = rec.partBuyer;
        }
    }

    openProductGroupFindForm(): void {
        this.productGroupFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent): void {
        if (this.cmRecord) {
            this.cmRecord.productGroup = selectedRow[0].productGroup;
            this.dataModified();
            this.focusId = "productGroup";
            this.doFocus();
        }
    }

    openProductSubGroupFindForm(): void {
        this.productSubGroupFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    productSubGroupFindFormGridClickOK(selectedRow: ProductSubGroupFindFormEvent): void {
        if (this.cmRecord) {
            this.cmRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.dataModified();
            this.focusId = "productSubgroup";
            this.doFocus();
        }
    }

    openContractFindForm(): void {
        this.contractFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent): void {
        if (this.cmRecord) {
            this.cmRecord.cmContract = selectedRow[0].contract;
            if (selectedRow[0].project) {
                this.cmRecord.cmProject = selectedRow[0].project;
                this.populateProjectRelatedFields(selectedRow[0]);
            }
            this.dataModified();
            this.focusId = "cmContract";
            this.doFocus();
        }
    }

    projectFindForm(): void {
        this.projectFindFormComponent.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    projectFindFormGridClickOK(projectRowData: ProjectFindFormEvent): void {
        if (this.cmRecord) {
            this.cmRecord.cmProject = projectRowData[0].project;
            this.populateProjectRelatedFields(projectRowData[0]);
        }
    }

    lookUpProject() {
        let project = lodash.get(this, "cmRecord.cmProject", null);
        if (!isNullOrEmpty(project)) {
            let params: FindFormProjectListRequestDTO = {
                "project":      project,
                "businessUnit": this.userData.businessUnit
            };
            this.cmIdentificationService.getProjectList(params).subscribe(data =>{
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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

    populateProjectRelatedFields(projectRowData: GProject): void {
        if (this.cmRecord) {
            this.cmRecord.cmPriority = projectRowData.priorityRating;
            this.cmRecord.cmProjectDesc =  projectRowData.projectDesc;
            if (projectRowData.contract) {
                this.cmRecord.cmContract = projectRowData.contract;
            }
            this.dataModified();
        }
    }

    openProgramFindForm(): void {
        let findFormParams: any = {};
        findFormParams.moduleType = "CM";
        findFormParams.useContractToProgram = "F";
        findFormParams.contract = "";
        findFormParams.useProjectToProgram = "F";
        findFormParams.project = this.cmRecord.cmProject ? this.cmRecord.cmProject : '';
        this.programFindForm.loadComponent()
            .then(element => {
                element.showFindForm(findFormParams, false);
            })
    }

    programFindFormGridClickOK(programRowData: ProgramFindFormEvent): void {
        if (this.cmRecord) {
            this.cmRecord.cmProgramcode = programRowData[0].programCode;
            this.dataModified();
            this.focusId = "cmProgramcode";
            this.doFocus();
        }
    }

    openCustomerFindForm(focusId: string): void {
        this.focusId = focusId;
        this.customerFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent): void {
        if (this.cmRecord) {
            this.cmRecord.customerNumber = selectedRow[0].customer;
            this.cmRecord.customerName = selectedRow[0].customerName;
            this.dataModified();
            this.doFocus();
        }
    }

    openLoginIdFindForm(): void {
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        this.cmRecord.owner = rows[0].loginId;
        this.isOwnerValid = true;
        this.dataModified();
    }

    loadPartNumberDetails(partNumber: string) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit,
                "fetchFlowableCustomElements": true
            };
            return firstValueFrom(this.tipSharedService.angularDataService.getItemMaster(params)).then(data => {
                if (data.body.itemMaster) {
                    this.partInfoFromItemMaster(data.body.itemMaster);
                }
                // Add custom data flow logic
                if (data.body.itemMaster && data.body.flowableCustomElements && data.body.flowableCustomElements.length > 0 && this.cmRecord.cmPn != this.loadedPartNumber) {
                    this.flowItemMasterCustomDataToCMRec(data.body.flowableCustomElements);
                }
                this.loadedPartNumber = this.cmRecord.cmPn;
            });
        }
        return Promise.resolve();
    }

    flowItemMasterCustomDataToCMRec(flowableCustomElementsData) {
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

    openSupplierFindForm(): void {
        this.supplierFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    supplierFindFormGridClickOK(supplierRowsData: SupplierFindFormEvent): void {
        const supplierRowData = supplierRowsData[0];
        if (this.cmRecord) {
            this.cmRecord.cmSupplier = supplierRowData.supplierNumber;
            this.cmRecord.siteCode = supplierRowData.siteCode;
            this.updateSiteCode(false);
            this.focusId = "cmSupplier";
            this.doFocus();
            this.dataModified();
        }
    }

    lookupPartNumber (): void {
        if (this.cmRecord && this.cmRecord.cmPn) {
            this.loadPartNumberDetails(this.cmRecord.cmPn)
                .then(() => this.partNumberChanged());
        } else {
            this.partInfoFromItemMaster({});
            this.loadedPartNumber = this.cmRecord? this.cmRecord.cmPn : null;
        }
    }

    openAddDataSegment(fromEngr?: boolean): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => super.addDataSegment(element, fromEngr))
    }

    drilldownBuyer(): void {
        this.showInfoDrilldownFrom(this.cmRecord.cmBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPlanner(): void {
        this.showInfoDrilldownFrom(this.cmRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    supplierDrillDownOpen(): void {
        this.showInfoDrilldownFrom(this.cmRecord.cmSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.cmRecord.siteCode);
    }

    partNumberDrillDownOpen(): void{
        this.showInfoDrilldownFrom(this.cmRecord.cmPn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    ownerDrillDownOpen(): void {
        this.showInfoDrilldownFrom(this.cmRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    //Author
    drilldownCmInspector(): void {
        this.showInfoDrilldownFrom(this.cmRecord.cmInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownRevisedBy(): void {
        this.showInfoDrilldownFrom(this.cmRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: number, fieldData2?: string): void {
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

    makeCmTypeFieldConfigsObject(lockField: string, validationField: string, requiredField: string, forceRequiredField: string, canFlowOverField: string): CmTypeFieldConfigs {
        return { lockField, validationField, requiredField, forceRequiredField, canFlowOverField };
    }

    getUiElementsToCmTypeFields(): {[key: string]: CmTypeFieldConfigs} {
        return {
            "cmSummary":            this.makeCmTypeFieldConfigsObject(null, null, null, "forceCmSummary", "flowOverSummary"),
            "cmPo":                 this.makeCmTypeFieldConfigsObject("lockPoFld", "poNumberValidate", null, null, "flowOverPoNumber"),
            "cmLn":                 this.makeCmTypeFieldConfigsObject("lockPoLineFld", null, null, null, "flowOverPoLineNumber"),
            "cmSupplier":           this.makeCmTypeFieldConfigsObject("lockSupplierFld", "snValidate", null, null, "flowOverSupplier"),
            "siteCode":             this.makeCmTypeFieldConfigsObject("lockSiteCode", null, null, null, "flowOverSiteCode"),
            "cmPn":                 this.makeCmTypeFieldConfigsObject("lockPnFld", "pnValidate", null, null, "flowOverPartNumber"),
            "cmContract":           this.makeCmTypeFieldConfigsObject("lockContractFld", "contractValidate", null, null, "flowOverContract"),
            "cmProject":            this.makeCmTypeFieldConfigsObject("lockProjectFld", "projectValidate", null, null, "flowOverProject"),
            "cmProgramcode":        this.makeCmTypeFieldConfigsObject("lockProgramFld", "programValidate", null, null, "flowOverProgramCode"),
            "planner":              this.makeCmTypeFieldConfigsObject("lockPlannerFld", null, null, null, "flowOverPlanner"),
            "cmBuyer":              this.makeCmTypeFieldConfigsObject("lockBuyerFld", null, null, null, "flowOverBuyer"),
            "customerNumber":       this.makeCmTypeFieldConfigsObject("lockCustomerNumber", "customerNumberValidate", null, null, "flowOverCustomer"),
            "productGroup":         this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverProductGroup"),
            "productSubgroup":      this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverProductSubGroup"),
            "mfgPartNumber":        this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverManufacturerPartNumber"),
            "cmPartCriticality":    this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverPartCriticality"),
            "salesOrderNumber":     this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverSalesOrderNumber"),
            "salesOrderLineNumber": this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverSalesOrderLineNumber"),
            "cmPriority":           this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverPriority"),
            "releaseNum":           this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverReleaseNumber"),
            "cmPnRev":              this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverPartRevision"),
            "cmCommodity":          this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverCommodityCode"),
            "cmModelNumber":        this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverEndUsePartModelNumber"),
            "partDescription":      this.makeCmTypeFieldConfigsObject(null, null, null, null, "flowOverPartDescription"),
            "customerName":         this.makeCmTypeFieldConfigsObject("lockCustomerName", "customerNameValidate", null, null, null),
        };
    }

    defaultUiFields(): void {
        this.adminDrawerView = [
            {
                "id":                      "cmProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmProjectDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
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
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.cmRecord,
                "bindValue":               "customerName",
                "ngClickEvent":            this.openCustomerFindForm.bind(this, "customerName"),
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "maxlength":               80,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isFlowOverIconVisible":   false,
                "helpdoc_key":             "CUSTOMER_NAME"
            }
        ];
        this.criticalView = [
            {
                "id":                      "cmSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "maxlength":               255,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmSummary",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "isSummaryElement":        true,
                "helpdoc_key":             "SUMMARY"
            },
            {
                "id":                      "cmPo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmPo",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openPoNumberFindForm.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "cmLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmLn",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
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
                "dataSource":              this.cmRecord,
                "bindValue":               "releaseNum",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "minimum":                 0,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "RELEASE_NUMBER",
                "numMaxValue":             9999999999,
                "numMinValue":             0
            },
            {
                "id":                      "cmSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmSupPn",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openSupPartFindForm.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                      "cmSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmSupplier",
                "dropdownselection":       "supplierList",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openSupplierFindForm.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isFlowOverIconVisible":   true,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.supplierDrillDownOpen.bind(this),
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSource":              this.cmRecord,
                "bindValue":               "siteCode",
                "dropdownselection":       "siteCodeList",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "cmDateCreat",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmDateCreat",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MFG_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "mfgPartNumber",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openMfgPartFindForm.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "MANUFACTURING_PART_NUMBER"
            }
        ];
        this.partView = [
            {
                "id":                      "cmPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmPn",
                "ngClickEvent":            this.openPartNumberFindForm.bind(this),
                "ngChangeEvent":           this.partNumberChanged.bind(this),
                "ngBlurEvent":             this.lookupPartNumber.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isFlowOverIconVisible":   true,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.partNumberDrillDownOpen.bind(this),
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                      "partDescription",
                "elementType":             "input",
                "displayLabelID":          "PART_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "partDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "cmPnRev",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmPnRev",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "cmCommodity",
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmCommodity",
                "maxlength":               81,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "cmModelNumber",
                "elementType":             "input",
                "displayLabelID":          "END_USE_PART_MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmModelNumber",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id":                      "cmPartCriticality",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmPartCriticality",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "PART_CRITICALITY"
            },
            {
                "id":                      "cmMslLevel",
                "elementType":             "input",
                "displayLabelID":          "MOISTURE_SENSITIVITY_LEVEL",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmMslLevel",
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
                "isReadOnly":              true,
                "dataSource":              this.cmRecord,
                "bindValue":               "productGroup",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openProductGroupFindForm.bind(this),
                "maxlength":               16,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "PRODUCT_GROUP"
            },
            {
                "id":                      "productSubgroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_SUB_GROUP",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.cmRecord,
                "bindValue":               "productSubgroup",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openProductSubGroupFindForm.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "PRODUCT_SUB_GROUP"
            },
            {
                "id":                      "alternate",
                "elementType":             "input",
                "displayLabelID":          "ALTERNATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.cmRecord,
                "bindValue":               "alternate",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ALTERNATE"
            }
        ];
        this.standardView = [
            {
                "id":                      "cmContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmContract",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openContractFindForm.bind(this),
                "maxlength":               130,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "cmProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmProject",
                "ngClickEvent":            this.projectFindForm.bind(this),
                "ngBlurEvent":             this.lookUpProject.bind(this),
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "cmPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmPriority",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "cmProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmProgramcode",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngClickEvent":            this.openProgramFindForm.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "cmDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmDrawNum",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_NUMBER"
            },
            {
                "id":                      "cmDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmDrawRev",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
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
                "dataSource":              this.cmRecord,
                "bindValue":               "planner",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownPlanner.bind(this),
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "PLANNER"
            },
            {
                "id":                      "cmBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmBuyer",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownBuyer.bind(this),
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             "BUYER"
            },
            {
                "id":                      "cmInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0006.07
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "cmInspector",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownCmInspector.bind(this),
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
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
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.cmRecord,
                "bindValue":               "customerNumber",
                "ngClickEvent":            this.openCustomerFindForm.bind(this, "customerNumber"),
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "ngBlurEvent":             () => populateCustomerName(this.cmRecord, this.angularDataService),
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isFlowOverIconVisible":   true,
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
                "dataSource":              this.cmRecord,
                "bindValue":               "salesOrderNumber",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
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
                "dataSource":              this.cmRecord,
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isFlowOverIconVisible":   true,
                "helpdoc_key":             'SALES_ORDER_LINE_ITEM'
            }
        ];
        this.referenceDocView = [
            {
                "id":                      "planNumber",
                "elementType":             "number",
                "displayLabelID":          "PLAN_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "planNumber",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLAN_NUMBER",
                "integerLen":              10,
                "floatLen":                0
            },
            {
                "id":                      "planRevision",
                "elementType":             "number",
                "displayLabelID":          "PLAN_REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "planRevision",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLAN_REVISION",
                "integerLen":              10,
                "floatLen":                0
            },
            {
                "id":                      "refDocModuleCode",
                "elementType":             "input",
                "displayLabelID":          "MODULE_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "refDocModuleCode",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "maxlength":               3,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MODULE_CODE"
            },
            {
                "id":                      "refDocSequence",
                "elementType":             "input",
                "displayLabelID":          "SEQUENCE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "refDocSequence",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER",
                "integerLen":              10,
                "floatLen":                0
            },
            {
                "id":                      "refDocRevision",
                "elementType":             "input",
                "displayLabelID":          "REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.cmRecord,
                "bindValue":               "refDocRevision",
                "ngChangeEvent":           this.tipUiDataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISION",
                "integerLen":              10,
                "floatLen":                0
            }
    ];
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            uiLayoutUtils.disableValidationIcons(this.criticalView);
            uiLayoutUtils.disableValidationIcons(this.partView);
            uiLayoutUtils.disableValidationIcons(this.standardView);
            uiLayoutUtils.disableValidationIcons(this.referenceDocView);
        }
        if (this.isFromUIConfig && this.cmTypeDomain) {
            [ ...this.adminDrawerView,
                ...this.criticalView,
                ...this.partView,
                ...this.standardView,
                ...this.referenceDocView
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.cmTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.cmTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    defaultReadOnlyField(element: TipQaUiElementId): boolean {
        return element == "cmCommodity" || element == "cmModelNumber";
    }

    partNumberChanged(): void {
        this.dmWhereUsedDataChanged = true;
        this.dataModified();
    }

    lookUpPODetails() {
        if (this.isPoValuesUpdated()) {
            if (this.validatePoValues()) {
                this.loadPOAndAssociatedDetails(["V", "N", "L"].includes(this.domain.getCmType()?.poNumberValidate));
            }
        }
    }

    isPoValuesUpdated(): boolean {
        return (this.cmRecord.cmPo != this.originalPONumber || this.cmRecord.cmLn != this.originalPOLineNumber || this.cmRecord.releaseNum != this.originalReleaseNumber);
    }

    validatePoValues(): boolean {
        return (this.cmRecord?.cmPo && this.cmRecord.cmLn != null && this.cmRecord.releaseNum != null);
    }

    loadPOAndAssociatedDetails(shouldDisplayValidation: boolean) {
        let params: PartNumberRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "poNumber": (this.cmRecord.cmPo).toUpperCase(),
            "poLine": this.cmRecord.cmLn,
            "releaseNum": this.cmRecord.releaseNum
        };

        this.changeManagementService.validatePO(params)
            .subscribe(data => {
                let message = data.message;
                if (message) {
                    if (shouldDisplayValidation) {
                        if (message.indexOf("exception") >= 0) {
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.poValidationFailure();
                        } else {
                            this.clearPartNumberAndRelatedFields();

                            if (this.domain.getCmType()?.poNumberValidate === 'L') {
                                this.warningMessage = this.vari[0][message] + " " + this.vari[0].WOULD_YOU_LIKE_TO_CONTINUE;
                                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                    .then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            this.poValidationSuccess(data);
                                        } else {
                                            this.poValidationFailure();
                                        }
                                    });
                            } else {
                                this.warningMessage = this.vari[0][message] + " " + this.vari[0].PLEASE_ENTER_CORRECT_INFO;
                                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                this.poValidationFailure();
                            }
                        }
                    } else {
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        if (data.partNumber && data.partNumber !== this.cmRecord.cmPn) {
            this.cmRecord.cmPn = data.partNumber;
            this.loadPartNumberDetails(this.cmRecord.cmPn);
            this.partNumberChanged();
        }
    }

    setSupplierAndSiteCodeReadOnly(isFirstCall: boolean = false, isInvalidPoForSupplierRestricted: boolean = false) {
        this.isSupplierAndSiteCodeReadOnly(isFirstCall, isInvalidPoForSupplierRestricted).then(isFieldReadOnly => {
			if (this.lookUpUIElementById?.has("cmSupplier")) {
				this.lookUpUIElementById.get("cmSupplier").isReadOnly = (isFieldReadOnly || this.domain.getCmType()?.lockSupplierFld == 'T');
			}
			if (this.lookUpUIElementById?.has("siteCode")) {
				this.lookUpUIElementById.get("siteCode").isReadOnly = (isFieldReadOnly || this.domain.getCmType()?.lockSiteCode == 'T') ;
			}
		});
    }

    clearPartNumberAndRelatedFields() {
        this.cmRecord.cmPn = "";
        this.loadedPartNumber = "";
        this.cmRecord.partDescription = "";
        this.cmRecord.mfgPartNumber = "";
        this.cmRecord.cmCommodity = "";
        this.cmRecord.cmPnRev = "";
        this.cmRecord.cmMslLevel = "";
        this.cmRecord.cmBuyer = "";
        this.cmRecord.cmModelNumber = "";
        this.cmRecord.cmPartCriticality = "";
        this.cmRecord.cmDrawNum = "";
       this.updateSupplierAndSiteCodeField();
    }

    lookUpPODetailsBeforeUpdate() {
        this.originalPONumber = this.cmRecord.cmPo;
        this.originalPOLineNumber = this.cmRecord.cmLn;
        this.originalReleaseNumber = this.cmRecord.releaseNum;
    }

    isValidSupplierAndPoNumberCombination(isInvalidPoForSupplierRestricted: boolean = false): boolean {
        if(this.domain.supplierRestrictionObj.supplierRestricted) {
            return !isInvalidPoForSupplierRestricted;
        }
        return !isNullOrEmptyZeroAsNotNull(this.cmRecord.cmSupplier);
    }
    isSupplierAndSiteCodeReadOnly(needValidationCheck: boolean = false, isInvalidPoForSupplierRestricted: boolean = false) {
        if(!needValidationCheck) {
			return Promise.resolve((this.validatePoValues() && this.isValidSupplierAndPoNumberCombination(isInvalidPoForSupplierRestricted)) ||
			this.readOnlyBasedOnSupplier("cmSupplier") || this.isIdentificationViewOnly());
		} else {
			return this.isValidPo().then(isValidPoNumber => {
				if((this.validatePoValues() && isValidPoNumber) ||
				this.readOnlyBasedOnSupplier("cmSupplier") || this.isIdentificationViewOnly() ) {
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
            "poNumber":     isNullOrEmptyString(this.cmRecord.cmPo) ? this.cmRecord.cmPo : (this.cmRecord.cmPo).toUpperCase(),
            "poLine":       this.cmRecord.cmLn,
            "releaseNum":   this.cmRecord.releaseNum
        };
        let isValidPoNumber = true;
        return firstValueFrom(this.changeManagementService.validatePO(params))
            .then(data => {
                if(isNullOrEmptyZeroAsNotNull(data.supplier)) {
                    isValidPoNumber = false;
                }
                return isValidPoNumber;
            })

    }

    updateSupplierAndSiteCodeField(isFirstCall: boolean = false, data?: any) {
		let isInvalidPoForSupplierRestricted: boolean = false;
        let cmSupplier = "";
        if(!isNullOrEmptyZeroAsNotNull(data?.cmSupplier)) {
            cmSupplier = data?.cmSupplier;
        } else if(!isNullOrEmptyZeroAsNotNull(data?.supplier)) {
            cmSupplier = data?.supplier;
        }
        if((!isNullOrEmptyZeroAsNotNull(cmSupplier) && this.domain.supplierRestrictionObj.supplierRestricted) || !this.domain.supplierRestrictionObj.supplierRestricted) {
            this.cmRecord.cmSupplier = cmSupplier;
            this.cmRecord.siteCode = !isNullOrEmptyZeroAsNotNull(data?.siteCode) ? data?.siteCode : "";;
        } else {
            this.cmRecord.cmSupplier = this.userData.restrictSupplier;
            this.cmRecord.siteCode = this.userData.restrictSupplierSite;
            isInvalidPoForSupplierRestricted = true;
        }
		this.setSupplierAndSiteCodeReadOnly(isFirstCall, isInvalidPoForSupplierRestricted);
	}

}

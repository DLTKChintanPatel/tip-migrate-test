import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, signal} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import lodash from 'lodash';
import { FindFormProjectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { RskCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskCreateOrUpdateRequestDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { Router } from '@angular/router';
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { AlternatePartFindFormComponent, AlternatePartFindFormEvent } from "../../common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "../../common/findFormAngular/contractFindForm/contractFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "../../common/findFormAngular/customerFindForm/customerFindForm.component";
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "../../common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "../../common/findFormAngular/programFindForm/programFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "../../common/findFormAngular/projectFindForm/projectFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { TipInfoDrilldownComponent } from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipQaUiComponent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipQaDropDownSelectOptions, TipQaUiElement, TipQaUiElementId } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableComponent, TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { ExtendedRskRecord, RiskManagementDomain } from "../riskManagement.domian";
import { RiskManagementService } from "../riskManagement.svc";
import { RiskManagementCommonController } from "../riskManagementCommon.controller";
import {  RskIdentificationService1 } from "./rskIdentification.svc";
import $log from 'hlog';
import { RskTypeDomain } from "../rskAdministration/rskModuleSetup/rskType/rskType.domain";
import { RskRecord } from "src/sm_client/app/common/dataservice/domain/rskRecord.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { GItemMaster } from "src/sm_client/app/common/dataservice/domain/gItemMaster.model";
import { populateCustomerName } from "src/sm_client/app/utils/customerUtils";
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { PartNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/partNumberResponseDTO.model";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipValidationTypeInfoComponent } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";

type RskTypeValidationField = { lockField: string; validationField: string; requiredField: string; forceRequiredField: string; }
interface RskIdentificationRskRecord extends ExtendedRskRecord {
    supplierList?: TipQaDropDownSelectOptions[],
    siteCodeList?: TipQaDropDownSelectOptions[],
    _customerNamePromise?: Promise<void>}
@Component({
    selector: 'rsk-identification',
    templateUrl: './rskIdentification.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        AlternatePartFindFormComponent,
        ContractFindFormComponent,
        CustomerFindFormComponent,
        DataSegmentFindFormComponent,
        LoginIdFindFormComponent,
        PartNumberFindFormComponent,
        PoNumberFindFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        ProgramFindFormComponent,
        ProjectFindFormComponent,
        SupplierFindFormComponent,
        TipInfoDrilldownComponent,
        TipAdminUiDrawerComponent,
        TipQaUiComponent,
        TipZoomMemoFormComponent,
        TipUiSortableComponent,
        TipValidationTypeInfoComponent
    ]
})
export class RskIdentificationComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    criticalView: TipQaUiElement[] = [];
    partView: TipQaUiElement[] = [];
    standardView: TipQaUiElement[] = [];
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsPartView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    receiving: boolean;
    updating: boolean;
    rskRecord: RskIdentificationRskRecord;
    isOwnerValid: boolean;
    warningMessage: string;
    originalPONumber: string;
    originalPOLineNumber: number;
    originalReleaseNumber: number;
    oldPartNumber: string;
    refreshDataSource = signal<number>(0);

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;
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
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element);
    }
    @ViewChild(TipAdminUiDrawerComponent) set adminUiDrawerInit(element: TipAdminUiDrawerComponent) {
        if(element) {
            element.handleAdminUIPaneOpenClose('RSKIdentificationParentId', false);
        }
    }
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;

    constructor( public domain: RiskManagementDomain, public tipSharedService: TipSharedService, public rskIdentificationService: RskIdentificationService1,
        public notificationService: NotificationService, router: Router, public changeManagementService: RiskManagementService, public rskTypeDomain: RskTypeDomain) {
        super('rskIdentification', domain, tipSharedService, notificationService, changeManagementService, router);
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("rsksn"))  {
            let rsksn = url.searchParams.get("rsksn");
            if (rsksn) {
                this.rsksn = Number.parseInt(rsksn);
            }
        } else {
            this.rsksn = this.navigationService.getCurrentParams().rsksn;
        }

        this.isFromUIConfig = false;
        this.domain.currentTab = this.name;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "rskTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    ngOnInit(): void {
        super.onInit();
        if (this.navigationService.getCurrentState().name?.includes('rsktypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.rskRecord = {};
            this.oldPartNumber = "";
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            this.setLanguageFromUiConfiguration();
        }

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.CREATE_RSK, () => {
            this.initializeRskIdentificationFields();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.SAVE_RSK, () => {
            this.saveData(false);
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            this.initializeRskIdentificationFields();
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "RSK_TYPE_RECORD_CHANGED", (recordSaved) => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            if (recordSaved.payload) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "CANCEL_RSK_TYPE_CHANGES", () => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "RSK_SHOW_HISTORY_CHANGED", () => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            this.initializeUILayout();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeRskIdentificationFields();
    }

    initializeUILayout(): void {
        this.loadUILayoutIdentification().then(() => {
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.partView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView);
            if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.rskTypeDomain.isScreenReadOnly()) {
                uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
                uiLayoutUtils.disableValidationIcons(this.criticalView);
                uiLayoutUtils.disableValidationIcons(this.partView);
                uiLayoutUtils.disableValidationIcons(this.standardView);
            }
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            if (this.isFromUIConfig) {
                this.rskRecord = {};
                this.oldPartNumber = "";
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.rskRecord);
            }
            if (this.isIdentificationViewOnly()) {
                this.setScreenViewOnly();
            }
            if (this.userData.restrictSupplier && !this.isFromUIConfig) {
                this.getDefaultContacts(this.rskRecord);
            }
            this.populateSupplierSiteCodes(lodash.get(this, "lookUpUIElementById.rskSupplier.isReadOnly", false));
            this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
            this.subscribeForRecordLockNotification();
            this.setSupplierAndSiteCodeReadOnlyBasedOnPO();
            // Trigger change detection for OnPush parent strategy after async layout load
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        });
    }

    isIdentificationViewOnly(): boolean {
        return this.isFromUIConfig || this.isScreenReadOnly() || this.rskRecord.rskStatus != 'NEW';
    }

    getCombinedArrayOfAllSection(): any {
        return [ this.adminDrawerView, this.criticalView, this.partView, this.standardView ];
    }

    /** Disable and enable field based on RSK type */
    enableDisableField(): void {
        if (!objectIsEmpty(this.domain.getRskType())) {
            let uiElementsToEnableDisableFields = this.getUiElementsToRskTypeValidationFields();
            let uiElementsKey = Object.keys(uiElementsToEnableDisableFields);
            uiElementsKey.forEach(elementId => {
                let lockAndValidationField = uiElementsToEnableDisableFields[elementId];
                let lockFieldValue = this.domain.getRskType()[lockAndValidationField.lockField];
                let validateFieldValue = this.domain.getRskType()[lockAndValidationField.validationField] ?
                    this.domain.getRskType()[lockAndValidationField.validationField] : "O";
                let requiredFieldValue = this.domain.getRskType()[lockAndValidationField.requiredField];
                let forceRequiredValue = this.domain.getRskType()[lockAndValidationField.forceRequiredField];

                this.setElementState(elementId, lockFieldValue, validateFieldValue, requiredFieldValue, forceRequiredValue);
            });
        }
    }

    isTrueValue(value: string): boolean {
        if (value == 'T') {
            return true;
        }
        if (value == 'F') {
            return false;
        }
        return Boolean(value);
    }

    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, isRequired: string, forceRequired: string, editWoRevValue?: string): void {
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

    readOnlyBasedOnSupplier(element: string|number ): boolean {
        if (!this.domain.supplierRestrictionObj?.supplierRestricted) {
            return false;
        }
        let supplierFieldId: string[] = [ "rskSupplier" ];
        let disableWhenSupRestricted: string[] = [ "siteCode", "rskContract", "rskProject", "customerNumber", "customerName"];
        const elementStr = "" + element;
        if ((supplierFieldId.includes(elementStr) && !this.domain.supplierRestrictionObj?.hasMultipleSupplier)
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
        uiLayoutUtils.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateRskType.bind(this));
    }

    updateRskType(): void {
        if (this.isWebAdminAndFromUiConfig() && (this.rskTypeDomain && !this.rskTypeDomain.getIsScreenReadOnly())) {
            this.updateCustomElementsValidations();
            this.rskTypeDomain.setRecordEdited(true);
            this.rskTypeDomain.setSaveDataDisable(false);
            this.setValidationTypeBasedOnPoNumber();
            let uiElementsToRskTypeValidationFields = this.getUiElementsToRskTypeValidationFields();
            let uiElementsForValidation = Object.keys(uiElementsToRskTypeValidationFields);
            uiElementsForValidation.forEach(elementId => {
                let validationFields = uiElementsToRskTypeValidationFields[elementId];
                if (validationFields.lockField) {
                    this.domain.getRskType()[validationFields.lockField] = this.lookUpUIElementById.get(elementId).isLocked ? "T" : "F";
                }
                if (validationFields.validationField) {
                    this.domain.getRskType()[validationFields.validationField] = this.lookUpUIElementById.get(elementId).validationType;
                }
                if (validationFields.forceRequiredField) {
                    this.domain.getRskType()[validationFields.forceRequiredField] = this.lookUpUIElementById.get(elementId).forceRequired ? "T" : "F";
                }
            });
            this.setIsRequiredBasedOnPoNumber();
        }
    }

    setValidationTypeBasedOnPoNumber(): void {
        this.lookUpUIElementById.get('rskLn').validationType = this.lookUpUIElementById.get('rskPo').validationType;
    }

    setIsRequiredBasedOnPoNumber(): void {
        this.lookUpUIElementById.get("rskPo").isRequired = this.domain.getRskType()?.poNumberValidate == 'V';
        this.lookUpUIElementById.get("rskLn").isRequired = this.domain.getRskType()?.poNumberValidate == 'V';
        this.lookUpUIElementById.get("releaseNum").isRequired = this.domain.getRskType()?.poNumberValidate == 'V';
    }

    loadUILayoutIdentification(): Promise<any> {
        this.defaultUiFields();
        if (this.domain.getRskType()?.typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getRskType().type,
                    "typeRev":      this.domain.getRskType().typeRev,
                    "businessUnit": this.userData.businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && lodash.isString(result.layoutObject)) {
                        let uiLayoutObj = JSON.parse(result.layoutObject);
                        if (uiLayoutObj) {
                            this.processUILayoutString(uiLayoutObj);
                        }
                    } else {
                        if (result && result.message) {
                        }
                    }
                });
            });
        }
        return Promise.resolve();
    }

    processUILayoutString(uiLayoutObj): void {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.partView, uiLayoutObj.criticalView, uiLayoutObj.standardView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
        let viewList = [ 'adminDrawerView', 'partView', 'criticalView', 'standardView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName: string, uiLayoutObj, allSavedElements: Map<string|number, TipQaUiElement>, allDefaultElements: Map<string|number, TipQaUiElement>) {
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
        let uiLayout = { "adminDrawerView": adminDrawerView, "partView": partView, "criticalView": criticalView, "standardView": standardView };
        let uiLayoutString = JSON.stringify(uiLayout);

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getRskType().type,
            "typeRev":      this.domain.getRskType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                    this.updateRskType();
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
    }

    initUISortingOptions(): void {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties('criticalView');
        this.sortableOptionsPartView = this.getSortableOptionsProperties('partView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.rskTypeDomain && this.rskTypeDomain.isScreenReadOnly())) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly(): void {
        uiLayoutUtils.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeRskIdentificationFields(): void {
        if (this.rsksn) {
            let params = {
                "rsksn":        this.rsksn,
                "businessUnit": this.userData.businessUnit
            };
            this.getRskData(params).subscribe(data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else if ( data.rskRecord ) {
                    this.domain.setRskType(data.rskType);
                    this.setRskAndRelatedData(data);
                    this.getPotentialAreasOfImpactList();
                    this.getRskRecordForIdentification();
                    this.initializeUILayout();
                }
            });
        }
        else {
            this.getRskRecordForIdentification();
            this.getPotentialAreasOfImpactList();
            if (this.domain.isRskCreating) {
                this.setDefaultValues();
            }
            this.initializeUILayout();
        };
    }

    getRskRecordForIdentification(): void {
        this.rskRecord = lodash.cloneDeep(this.domain.getRskRecord() ? this.domain.getRskRecord() : {});
        this.oldPartNumber = this.rskRecord.rskPn;
    }

    setDefaultValues(): void {
        if (this.domain.isRskCreating) {
            this.angularDataService.getCurrentDBTime()
                .subscribe(data => {
                    if (data.currentDate) {
                        this.rskRecord.rskDateCreat = frmtDateToDate(data.currentDate);
                    }
                });
            this.rskRecord.rskInspector = this.userData.loginId;
            this.rskRecord.releaseNum = 0;
        }
    }

    getReadOnlyRskRecordOnThisScreen(): ExtendedRskRecord {
        return lodash.cloneDeep(this.rskRecord);
    }

    saveData(userAcceptedAllWarnings: boolean): void {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        // Optionally trigger customer lookup but don't block save if it fails
        if (this.rskRecord.customerNumber && !this.rskRecord.customerName) {
            populateCustomerName(this.rskRecord, this.angularDataService).catch(() => {
                // Ignore customer lookup errors - don't block save
            }).finally(() => {
                this.performSave(userAcceptedAllWarnings);
            });
        } else {
            this.performSave(userAcceptedAllWarnings);
        }
    }

    private performSave(userAcceptedAllWarnings: boolean): void {
        let rskRecordParams: RskCreateOrUpdateRequestDTO = {
            "rskRecord":               this.getReadOnlyRskRecordOnThisScreen() as RskRecord,
            "isCreating":              this.domain.isRskCreating,
            "isUpdating":              this.domain.isRskUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "screenName":              this.name
        };
        this.formatDatesToString(rskRecordParams.rskRecord);

        this.riskManagementService.saveOrUpdateRskRecord(rskRecordParams).subscribe(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                if(data && data.rskData) {
                    this.setDomainRskDataAndRecord(data.rskData);
                }
                this.rskRecord = lodash.cloneDeep(this.domain.getRskRecord());
                this.oldPartNumber = this.rskRecord.rskPn;
                if (this.dmWhereUsedDataChanged) {
                    this.applyDmWhereUsedChanges(this.userData.businessUnit, "RSK", this.rskRecord.rsksn,
                        this.rskRecord.rsksn, this.rskRecord.rskPn);
                }
                this.saveCustomElementsData(this.domain.getRskRecord())
                    .then(() => {
                        this.saveDataCompleted(data.rskData, data.rskListRow, rskRecordParams.isCreating);
                        if (rskRecordParams.isCreating) {
                            this.navigateToProcessing();
                        } else {
                            this.initializeUILayout();
                        }
                    });
            }
        });
    }

    validateRequiredCustomFields(): boolean {
        let viewList: string[] = [ 'criticalView', 'partView', 'standardView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    handleValidationErrors(message: string): void {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage, true).then(accept => {
            if (accept) {
                this.saveData(accept);
            } else {
                this.doFocus();
            }
        });
    }

    populateSupplierSiteCodes(supplierIsReadOnly: any): void {
        if (this.rskRecord) {
            this.rskRecord.supplierList = [];
            this.rskRecord.siteCodeList = [];
            let supplierList: string[] = [];
            if (this.userData.suppliers) {
                supplierList = lodash.cloneDeep(this.userData.suppliers);
                if (supplierIsReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (supplierList.length == 1 && isNullOrEmptyZeroAsNotNull(this.rskRecord.rskSupplier)) {
                        this.rskRecord.rskSupplier = supplierList[0];
                        this.lookUpUIElementById.get('rskSupplier').isReadOnly = true;
                    } else if (supplierList.indexOf(this.userData.restrictSupplier) > -1  && isNullOrEmptyZeroAsNotNull(this.rskRecord.rskSupplier)) {
                        this.rskRecord.rskSupplier = this.userData.restrictSupplier;
                    }
                }
            }
            supplierList.sort();
            this.rskRecord.supplierList = supplierList.map(r => ({id: r, name: r}));
            this.updateSiteCode(this.lookUpUIElementById.has('siteCode') ? this.lookUpUIElementById.get('siteCode').isReadOnly: false);
        }
    }

    supplierBlurred (): void {
        this.updateSiteCode(lodash.get(this, "lookUpUIElementById.siteCode.isReadOnly", false));
    }

    updateSiteCode(siteCodeReadOnly: any): void {
        if (this.rskRecord) {
            if (this.userData.restrictSupplier && isNullOrEmptyZeroAsNotNull(this.rskRecord.siteCode)) {
                let siteCodeList: any[] = [];
                let rskSupplier: string = this.rskRecord.rskSupplier;
                siteCodeList = lodash.cloneDeep(this.userData.supplierSiteCodeMap[rskSupplier]);
                if (siteCodeReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.rskRecord.supplierList.length == 1 && siteCodeList.length == 1) {
                        this.rskRecord.siteCode = siteCodeList[0];
                        this.lookUpUIElementById.get("siteCode").isReadOnly = true;
                    } else if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                        //Auto select default site code if there is multiple available in list
                        this.rskRecord.siteCode = this.userData.restrictSupplierSite;
                    }
                }
                //Clear the sitecode on supplier number change
                if (siteCodeList && this.rskRecord.siteCode && siteCodeList.indexOf(this.rskRecord.siteCode) < 0) {
                    this.rskRecord.siteCode = "";
                }
                this.rskRecord.siteCodeList = siteCodeList.map(r => ({name: r ? r : " ", id: r ? r : " "}));
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes(): void {
        if (this.rskRecord?.rskSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.rskRecord.rskSupplier
            };
            firstValueFrom(this.tipSharedService.angularDataService.getSupplierName(params))
                .then(result => result.body)
                .then(data => {
                    let siteCodeList = [];
                    if (data.siteCodeList) {
                        siteCodeList = data.siteCodeList;
                    } else if (this.rskRecord.siteCode) {
                        siteCodeList = [this.rskRecord.siteCode];
                    }
                    if (siteCodeList && this.rskRecord.siteCode && siteCodeList.indexOf(this.rskRecord.siteCode) < 0) {
                        this.rskRecord.siteCode = "";
                    }
                    this.rskRecord.siteCodeList = siteCodeList.map(r => ({ name: r , id: r }));
                });
        }
    }

    openPoNumberFindForm(): void {
        this.poNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm(this, false);
            })
    }

    poNumberFindFormGridClickOK(selectedRows: PoNumberFindFormEvent): void {
        if (this.rskRecord && lodash.size(selectedRows) > 0) {
            this.rskRecord.rskPo = selectedRows[0].poNumber;
            this.rskRecord.rskLn = selectedRows[0].poLine;
            this.rskRecord.releaseNum = selectedRows[0].releaseNum;
            this.rskRecord.rskPn = selectedRows[0].partNumber;
            this.rskRecord.rskSupplier = selectedRows[0].supplier;
            this.rskRecord.siteCode = selectedRows[0].siteCode;
            this.updateSiteCode(false);
            this.setSupplierAndSiteCodeReadOnly();
            this.loadPartNumberDetails(this.rskRecord.rskPn);
            this.partNumberChanged();
            this.focusId = "rskPo";
            this.doFocus();
        }
    }

    openSupPartFindForm(): void {
        this.focusId = 'rskSupPn';
        this.alternateFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false, this.rskRecord.rskPn);
            })
    }

    openMfgPartFindForm(): void {
        this.focusId = 'mfgPartNumber';
        this.alternateFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false, this.rskRecord.rskPn);
            })
    }

    alternatePartGridClickOK(selectedRows: AlternatePartFindFormEvent): void {
        const selectedRow = selectedRows[0];
        if (this.rskRecord && selectedRow) {
            if (this.focusId == 'rskSupPn') {
                this.rskRecord.rskSupPn = selectedRow.supplierPartNumber;
                this.dataModified();
                this.focusId = "rskSupPn";
                this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                this.rskRecord.mfgPartNumber = selectedRow.mfgPartNumber;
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
            this.loadPartNumberDetails(selectedRow[0].partNumber);
        }
        this.partNumberChanged();
        this.focusId = "rskPn";
        this.doFocus();
    }

    partInfoFromItemMaster(rec: GItemMaster): void {
        if (this.rskRecord && rec) {
            if (this.rskRecord.rskDrawNum !== rec.drawingNumber) {
                this.rskRecord.rskDrawRev = "";
            }
            this.rskRecord.rskPn = rec.partNumber;
            this.rskRecord.partDescription = rec.partDesc;
            this.rskRecord.rskPnRev = rec.partRevision;
            this.rskRecord.rskCommodity = rec.commRefNum;
            this.rskRecord.rskModelNumber = rec.modelNumber;
            this.rskRecord.rskPartCriticality = rec.partCriticalityCode;
            this.rskRecord.rskMslLevel = rec.mslLevel;
            this.rskRecord.productGroup = rec.prodGroup;
            this.rskRecord.productSubgroup = rec.productSubgroup;
            this.rskRecord.rskDrawNum = rec.drawingNumber;
            this.rskRecord.planner = rec.partPlanner;
            this.rskRecord.rskBuyer = rec.partBuyer;

        }
    }

    flowItemMasterCustomDataToRskRec(flowableCustomElementsData) {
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

    openProductGroupFindForm(): void {
        this.productGroupFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    productGroupFindFormGridClickOK(selectedRows: ProductGroupFindFormEvent): void {
        if (this.rskRecord && lodash.size(selectedRows) > 0) {
            this.rskRecord.productGroup = selectedRows[0].productGroup;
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

    productSubGroupFindFormGridClickOK(selectedRows: ProductSubGroupFindFormEvent): void {
        if (this.rskRecord && lodash.size(selectedRows) > 0) {
            this.rskRecord.productSubgroup = selectedRows[0].productSubgroup;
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

    contractFindFormGridClickOK(selectedRows: ContractFindFormEvent): void {
        if (this.rskRecord && lodash.size(selectedRows) > 0) {
            this.rskRecord.rskContract = selectedRows[0].contract;
            if (selectedRows[0].project) {
                this.rskRecord.rskProject = selectedRows[0].project;
            }
            this.dataModified();
            this.focusId = "rskContract";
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
        if (this.rskRecord && lodash.size(projectRowData) > 0) {
            this.rskRecord.rskProject = projectRowData[0].project;
            this.rskRecord.rskProjectDesc = projectRowData[0].projectDesc;
            this.rskRecord.rskPriority = projectRowData[0].priorityRating;
            if (projectRowData[0].contract) {
                this.rskRecord.rskContract = projectRowData[0].contract;
            }
            this.dataModified();
            this.focusId = "rskProject";
            this.doFocus();
        }
    }

    getProjectData(): void {
        if (!isNullOrEmpty(this.rskRecord.rskProject)) {
            let params: FindFormProjectListRequestDTO = {
                "project":      this.rskRecord.rskProject,
                "businessUnit": this.userData.businessUnit
            };
            this.rskIdentificationService.getProjectList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.rskRecord.rskContract = projectList[0].contract;
                        }
                        this.rskRecord.rskProjectDesc = projectList[0].projectDesc;
                        this.rskRecord.rskPriority = projectList[0].priorityRating;
                    } else {
                        this.rskRecord.rskContract = '';
                        this.rskRecord.rskProjectDesc = '';
                        this.rskRecord.rskPriority = '';
                    }
                }
            });
        }
    }

    openProgramFindForm(): void {
        let findFormParams: any = {};
        findFormParams.moduleType = "RSK";
        findFormParams.useContractToProgram = "F";
        findFormParams.contract = "";
        findFormParams.useProjectToProgram = "F";
        findFormParams.project = this.rskRecord.rskProject ? this.rskRecord.rskProject : '';
        this.programFindForm.loadComponent()
            .then(element => {
                element.showFindForm(findFormParams, false);
            })
    }

    programFindFormGridClickOK(programRowData: ProgramFindFormEvent): void {
        if (this.rskRecord && lodash.size(programRowData) > 0) {
            this.rskRecord.rskProgramcode = programRowData[0].programCode;
            this.dataModified();
            this.focusId = "rskProgramcode";
            this.doFocus();
        }
    }

    openCustomerFindForm(): void {
        this.customerFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent): void {
        if (this.rskRecord && lodash.size(selectedRow) > 0) {
            this.rskRecord.customerNumber = selectedRow[0].customer;
            this.rskRecord.customerName = selectedRow[0].customerName;
            this.dataModified();
            this.focusId = "customerNumber";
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
        if(lodash.size(rows) < 1 ) {
            return;
        }
        this.rskRecord.owner = rows[0].loginId;
        this.isOwnerValid = true;
        this.dataModified();
    }

    loadPartNumberDetails(partNumber: string) {
        if (partNumber && partNumber != this.oldPartNumber) {
            this.oldPartNumber = partNumber;
            let params: ItemMasterRequestDTO = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit,
                "fetchFlowableCustomElements": true
            };
            return firstValueFrom(this.tipSharedService.angularDataService.getItemMaster(params)).then(data => {
                if (data.body?.itemMaster) {
                    this.partInfoFromItemMaster(data.body.itemMaster);
                    if (data.body.flowableCustomElements && data.body.flowableCustomElements.length > 0) {
                        this.flowItemMasterCustomDataToRskRec(data.body.flowableCustomElements);
                    }
                }

            });
        }
        return Promise.resolve();
    }

    openSupplierFindForm(): void {
        this.supplierFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            })
    }

    supplierFindFormGridClickOK(supplierRowsData: SupplierFindFormEvent): void {
        const supplierRowData = supplierRowsData[0];
        if (this.rskRecord && lodash.size(supplierRowData) > 0) {
            this.rskRecord.rskSupplier = supplierRowData.supplierNumber;
            this.rskRecord.siteCode = supplierRowData.siteCode;
            this.updateSiteCode(false);
            this.focusId = "rskSupplier";
            this.doFocus();
            this.dataModified();
        }
    }

    lookupPartNumber (): void {
        if (this.rskRecord && this.rskRecord.rskPn) {
            this.loadPartNumberDetails(this.rskRecord.rskPn)
                .then(() => this.dataModified());
        } else {
            this.partInfoFromItemMaster({});
            this.oldPartNumber = isNullOrEmptyZeroAsNotNull(this.rskRecord?.rskPn) ?  "" : this.rskRecord.rskPn;
        }
    }

    openAddDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => super.addDataSegment(element))
    }

    drilldownBuyer(): void {
        this.showInfoDrilldownFrom(this.rskRecord.rskBuyer, this.lang().PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPlanner(): void {
        this.showInfoDrilldownFrom(this.rskRecord.planner, this.lang().PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    supplierDrillDownOpen(): void {
        this.showInfoDrilldownFrom(this.rskRecord.rskSupplier, this.lang().SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.rskRecord.siteCode);
    }

    partNumberDrillDownOpen(): void {
        this.showInfoDrilldownFrom(this.rskRecord.rskPn, this.lang().PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    ownerDrillDownOpen(): void {
        this.showInfoDrilldownFrom(this.rskRecord.owner, this.lang().OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    //Author
    drilldownRskInspector(): void {
        this.showInfoDrilldownFrom(this.rskRecord.rskInspector, this.lang().AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: number, fieldData2?: string): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            this.infoDrillDown.loadComponent()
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

    makeRskTypeValidationFieldsObject(lockField: string, validationField: string, requiredField: string, forceRequiredField: string): RskTypeValidationField {
        return { lockField, validationField, requiredField, forceRequiredField };
    }

    getUiElementsToRskTypeValidationFields(): {[key: string]: RskTypeValidationField} {
        return {
            "rskSummary":     this.makeRskTypeValidationFieldsObject(null, null, null, "forceRskSummary"),
            "rskPo":          this.makeRskTypeValidationFieldsObject("lockPoFld", "poNumberValidate", null, null),
            "rskLn":          this.makeRskTypeValidationFieldsObject("lockPoLineFld", "poNumberValidate", null, null),
            "rskSupplier":    this.makeRskTypeValidationFieldsObject("lockSupplierFld", "snValidate", null, null),
            "siteCode":       this.makeRskTypeValidationFieldsObject("lockSiteCode", null, null, null),
            "rskPn":          this.makeRskTypeValidationFieldsObject("lockPnFld", "pnValidate", null, null),
            "rskContract":    this.makeRskTypeValidationFieldsObject("lockContractFld", "contractValidate", null, null),
            "rskProject":     this.makeRskTypeValidationFieldsObject("lockProjectFld", "projectValidate", null, null),
            "rskProgramcode": this.makeRskTypeValidationFieldsObject("lockProgramFld", "programValidate", null, null),
            "planner":        this.makeRskTypeValidationFieldsObject("lockPlannerFld", null, null, null),
            "rskBuyer":       this.makeRskTypeValidationFieldsObject("lockBuyerFld", null, null, null),
            "customerNumber": this.makeRskTypeValidationFieldsObject("lockCustomerNumber", "customerNumberValidate", null, null),
            "customerName":   this.makeRskTypeValidationFieldsObject("lockCustomerName", "customerNameValidate", null, null)
        };
    }

    defaultUiFields(): void {
        this.adminDrawerView = [
            {
                "id":                      "rskProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskProjectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC",
                "ngChangeEvent":           this.dataModified.bind(this)},
            {
                "id":                      "customerName",
                "elementType":             "mixedcasesearchableinputnouserentry",
                "displayLabelID":          "CUSTOMER_NAME",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.rskRecord,
                "bindValue":               "customerName",
                "ngClickEvent":            this.openCustomerFindForm.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "maxlength":               80,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER_NAME"
            }
        ];
        this.criticalView = [
            {
                "id":                      "rskSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "RSK_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "maxlength":               255,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskSummary",
                "ngChangeEvent":           this.dataModified.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isSummaryElement":        true,
                "helpdoc_key":             "SUMMARY"
            },
            {
                "id":                      "rskPo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskPo",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openPoNumberFindForm.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "rskLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskLn",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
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
                "dataSource":              this.rskRecord,
                "bindValue":               "releaseNum",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "minimum":                 0,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "rskSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskSupPn",
                "ngChangeEvent":           this.dataModified.bind(this),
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
                "id":                      "rskSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskSupplier",
                "dropdownselection":       "supplierList",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngBlurEvent":             this.supplierBlurred.bind(this),
                "ngClickEvent":            this.openSupplierFindForm.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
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
                "dataSource":              this.rskRecord,
                "bindValue":               "siteCode",
                "dropdownselection":       "siteCodeList",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "rskDateCreat",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskDateCreat",
                "ngChangeEvent":           this.dataModified.bind(this),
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
                "dataSource":              this.rskRecord,
                "bindValue":               "mfgPartNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openMfgPartFindForm.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MANUFACTURING_PART_NUMBER"
            }
        ];
        this.partView = [
            {
                "id":                      "rskPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskPn",
                "ngClickEvent":            this.openPartNumberFindForm.bind(this),
                "ngChangeEvent":           this.partNumberChanged.bind(this),
                "ngBlurEvent":              this.lookupPartNumber.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.partNumberDrillDownOpen.bind(this),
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
                "dataSource":              this.rskRecord,
                "bindValue":               "partDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "rskPnRev",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskPnRev",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "rskCommodity",
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.44
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskCommodity",
                "maxlength":               81,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "rskModelNumber",
                "elementType":             "input",
                "displayLabelID":          "END_USE_PART_MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.47
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskModelNumber",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id":                      "rskPartCriticality",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.50
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskPartCriticality",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_CRITICALITY"
            },
            {
                "id":                      "rskMslLevel",
                "elementType":             "input",
                "displayLabelID":          "MOISTURE_SENSITIVITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.53
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskMslLevel",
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
                "dataSource":              this.rskRecord,
                "bindValue":               "productGroup",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openProductGroupFindForm.bind(this),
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
                "dataSource":              this.rskRecord,
                "bindValue":               "productSubgroup",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":             this.openProductSubGroupFindForm.bind(this),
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
                "dataSource":              this.rskRecord,
                "bindValue":               "alternate",
                "ngChangeEvent":           this.dataModified.bind(this),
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
                "id":                      "rskContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskContract",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openContractFindForm.bind(this),
                "maxlength":               130,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "rskProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskProject",
                "ngClickEvent":            this.projectFindForm.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngBlurEvent":             this.getProjectData.bind(this),
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "rskPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskPriority",
                "ngChangeEvent":           this.dataModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "rskProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskProgramcode",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openProgramFindForm.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "rskDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.63
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskDrawNum",
                "ngChangeEvent":           this.rskDrawNumModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_NUMBER"
            },
            {
                "id":                      "rskDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskDrawRev",
                "ngChangeEvent":           this.dataModified.bind(this),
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
                "dataSource":              this.rskRecord,
                "bindValue":               "planner",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownPlanner.bind(this),
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLANNER"
            },
            {
                "id":                      "rskBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskBuyer",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownBuyer.bind(this),
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "BUYER"
            },
            {
                "id":                      "rskInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0006.07
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskInspector",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRskInspector.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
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
                "dataSource":              this.rskRecord,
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
                "dataSource":              this.rskRecord,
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
                "dataSource":              this.rskRecord,
                "bindValue":               "customerNumber",
                "ngClickEvent":            this.openCustomerFindForm.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngBlurEvent":             () => this.dataModified(),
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
                "dataSource":              this.rskRecord,
                "bindValue":               "salesOrderNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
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
                "dataSource":              this.rskRecord,
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             'SALES_ORDER_LINE_ITEM'
            }
        ];
        if (this.isFromUIConfig && this.rskTypeDomain) {
            [ ...this.criticalView,
                ...this.partView,
                ...this.standardView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.rskTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.rskTypeDomain.isScreenReadOnly();
                    }
                });
        }
    }

    rskDrawNumModified(): void {
        this.rskRecord.rskDrawRev = "";
        this.dataModified();
    }

    partNumberChanged(): void {
        this.dmWhereUsedDataChanged = true;
        this.dataModified();
    }

    setSupplierAndSiteCodeReadOnly() {
        if (this.validatePoValues()) {
            if (this.lookUpUIElementById.has("rskSupplier")) {
                this.lookUpUIElementById.get("rskSupplier").isReadOnly = true;
            }
            if (this.lookUpUIElementById.has("siteCode")) {
                this.lookUpUIElementById.get("siteCode").isReadOnly = true;
            }
        }
    }

    validatePoValues(): boolean {
        return (this.rskRecord?.rskPo && this.rskRecord.rskLn != null && this.rskRecord.releaseNum != null);
    }

    lookUpPODetails() {
        if (this.isPoValuesUpdated()) {
            if (this.validatePoValues()) {
                this.loadPOAndAssociatedDetails(["V", "N", "L"].includes(this.domain.getRskType()?.poNumberValidate));
            }
        }
    }

    updateSupplierAndSiteCodeStatus() {
        if (this.lookUpUIElementById.has("rskSupplier")) {
            this.lookUpUIElementById.get("rskSupplier").isReadOnly = this.readOnlyBasedOnSupplier("rskSupplier") || this.isIdentificationViewOnly();
        }
        if (this.lookUpUIElementById.has("siteCode")) {
            this.lookUpUIElementById.get("siteCode").isReadOnly = this.readOnlyBasedOnSupplier("siteCode") || this.isIdentificationViewOnly();
        }
    }

    loadPOAndAssociatedDetails(shouldDisplayValidation: boolean) {
        let params: PartNumberRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "poNumber": isNullOrEmptyString(this.rskRecord.rskPo) ? this.rskRecord.rskPo : (this.rskRecord.rskPo).toUpperCase(),
            "poLine": this.rskRecord.rskLn,
            "releaseNum": this.rskRecord.releaseNum
        };

        this.rskIdentificationService.validatePO(params)
            .subscribe(data => {
                let message = data.message;
                if (message) {
                    if (shouldDisplayValidation) {
                        if (message.indexOf("exception") >= 0) {
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.poValidationFailure();
                        } else {
                            this.clearSupplierAndSiteCode();
                            let warningMessage = "";
                            if (this.domain.getRskType()?.poNumberValidate === 'L') {
                                warningMessage = this.getVariMessage(message) + " " + this.getVariMessage('WOULD_YOU_LIKE_TO_CONTINUE');
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                    .then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            this.poValidationSuccess(data);
                                        } else {
                                            this.poValidationFailure();
                                        }
                                    });
                            } else {
                                warningMessage = this.getVariMessage(message) + " " + this.getVariMessage('PLEASE_ENTER_CORRECT_INFO');
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                this.poValidationFailure();
                            }
                        }
                    } else if (message == "PART_NOT_FOUND") {
                        this.poValidationFailure();
                    } else {
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.poValidationSuccess(data);
                }
            });
    }

    lookUpPODetailsBeforeUpdate() {
        this.originalPONumber = this.rskRecord.rskPo;
        this.originalPOLineNumber = this.rskRecord.rskLn;
        this.originalReleaseNumber = this.rskRecord.releaseNum;
    }

    isPoValuesUpdated(): boolean {
        return (this.rskRecord.rskPo != this.originalPONumber || this.rskRecord.rskLn != this.originalPOLineNumber || this.rskRecord.releaseNum != this.originalReleaseNumber);
    }

    poValidationSuccess(data: PartNumberResponseDTO) {
        this.rskRecord.rskSupplier = data.supplier;
        this.rskRecord.siteCode = data.siteCode;
        this.updateSiteCode(false);
        this.setSupplierAndSiteCodeReadOnly();
        if (data.partNumber && data.partNumber !== this.rskRecord.rskPn) {
            this.rskRecord.rskPn = data.partNumber;
            this.loadPartNumberDetails(this.rskRecord.rskPn);
            this.partNumberChanged();
        }
    }

    poValidationFailure(): void {
        this.clearSupplierAndSiteCode();
    }

    clearSupplierAndSiteCode() {
        this.rskRecord.rskSupplier = "";
        this.rskRecord.siteCode = "";
        this.updateSupplierAndSiteCodeStatus();
    }

    setSupplierAndSiteCodeReadOnlyBasedOnPO() {
        if (this.validatePoValues()) {
            this.setSupplierAndSiteCodeReadOnly();
        } else {
            this.updateSupplierAndSiteCodeStatus();
        }
    }
}

'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FailureModeEffectsCommonController } from "../failureModeEffectsCommon.controller";
import { ExtendedFmeRecord, FailureModeEffectsDomain } from "../failureModeEffects.domain";
import { FailureModeEffectsService } from "../failureModeEffects.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { FmeIdentificationService } from "./fmeIdentification.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { AlternatePartFindFormComponent, AlternatePartFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { LoginIdFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { ProductGroupFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { ProductSubGroupFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { isNullOrEmpty, isNullOrEmptyZeroAsNotNull, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { SaveLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { FmeCreateOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeCreateOrUpdateRequestDTO.model';
import { PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProductGroupFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component';
import { ProductSubGroupFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component';
import { LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { FindFormProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model';
import { FmeTypeDomain } from '../fmeAdministration/moduleSetup/fmeType/fmeType.domain';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { PartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model';
import { FmeRecord } from 'src/sm_client/app/common/dataservice/domain/fmeRecord.model';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { populateCustomerName } from 'src/sm_client/app/utils/customerUtils';
import { PartNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/partNumberResponseDTO.model";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

import { ImCustomData } from 'src/sm_client/app/common/dataservice/domain/imCustomData.model';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
    selector: 'fme-identification',
    templateUrl: './fmeIdentification.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipZoomMemoFormComponent,
        DataSegmentFindFormComponent,
        PoNumberFindFormComponent,
        SupplierFindFormComponent,
        PartNumberFindFormComponent,
        ProgramFindFormComponent,
        ProjectFindFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        ContractFindFormComponent,
        CustomerFindFormComponent,
        AlternatePartFindFormComponent,
        LoginIdFindFormComponent,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        TipQaUiComponent,
        TipAttachmentBarComponent,
    ],
})
export class FmeIdentificationComponent extends FailureModeEffectsCommonController implements OnInit, OnDestroy, AfterViewInit {
    findFormLoaded: {
        "workSupervisor"?: boolean,
        "owner"?: boolean
    };
    isFromUIConfig: boolean;
    fmeRecord: ExtendedFmeRecord;
    receiving: boolean;
    updating: boolean;
    criticalView: TipQaUiElement[];
    partView: TipQaUiElement[];
    standardView: TipQaUiElement[];
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsPartView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    focusId: string;
    isOwnerValid: boolean;
    originalPONumber: string;
    originalPOLineNumber: number;
    originalReleaseNumber: number;
    loadedPn: string;

    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;

    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element);
    }

    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.poNumberFindForm.componentSetter(element);
    }

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindForm.componentSetter(element);
    }

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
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

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }

    alternatePartFindForm = new LazyLoadedChildHelper<AlternatePartFindFormComponent>();
    @ViewChild(AlternatePartFindFormComponent) set alternatePartFindFormInit(element: AlternatePartFindFormComponent) {
        this.alternatePartFindForm.componentSetter(element);
    }

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;

    constructor(public fmeIdentificationService: FmeIdentificationService,
        public domain: FailureModeEffectsDomain,
        public failureModeEffectsService: FailureModeEffectsService,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public fmeTypeDomain: FmeTypeDomain, router: Router) {
        super('fmeIdentification', failureModeEffectsService, domain, tipSharedService, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.findFormLoaded = {};
        this.isFromUIConfig = false;
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('fmetypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.fmeRecord = {};
            this.loadedPn = "";
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
        }

        this.subscribeToEventQueueService(this.fmeTypeDomain, 'FME_TYPE_RECORD_CHANGED', (event) => {
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            let recordSaved = event.payload;
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.fmeTypeDomain, 'CANCEL_FME_TYPE_CHANGES', () => {
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.CREATE_FME, () => {
            this.initializeFmeIdentificationFields();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.SAVE_FME, () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeFmeIdentificationFields();
        });

        this.subscribeToEventQueueService(this.fmeTypeDomain, 'UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.domain.currentTab = this.name;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.isFromUIConfig && this.userData.isWebAdmin) {
            this.setLanguageFromUiConfiguration();
            this.adminUiDrawer.handleAdminUIPaneOpenClose("FMEIdentificationParentId", false);
        }
        this.initializeFmeIdentificationFields();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "fmeTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    initializeUILayout() {
        this.loadUILayoutIdentification().then(() => {
            this.disableAllValidationIcons();
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.partView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.standardView);
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            if (this.isFromUIConfig) {
                this.fmeRecord = {};
                this.loadedPn = "";
                uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.fmeRecord);
            }
            if (this.isIdentificationViewOnly()) {
                this.setScreenViewOnly();
            }
            if (this.userData.restrictSupplier && !this.isFromUIConfig) {
                this.getDefaultContacts(this.fmeRecord);
            }
            this.populateSupplierSiteCodes(this.lookUpUIElementById.has("fmeSupplier")
                ? this.lookUpUIElementById.get("fmeSupplier").isReadOnly : false);
            this.setSupplierAndSiteCodeReadOnlyBasedOnPO();
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.partView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isIdentificationViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || this.fmeRecord.fmeStatus != 'NEW';
    }

    getFmeRecordForIdentification() {
        this.fmeRecord = lodash.cloneDeep(this.domain.getFmeRecord() ? this.domain.getFmeRecord() : {});
        if(this.fmeRecord){
            this.loadedPn = this.fmeRecord.fmePn;
        } else {
            this.loadedPn = "";
        }
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.criticalView, this.partView, this.standardView ];
    }

    /** Disable and enable field based on FME type */
    enableDisableField() {
        if (this.domain.getFmeType()) {
            let uiElementsToEnableDisableFields = this.getUiElementsToFmeTypeValidationFields();
            let uiElementsKey = Object.keys(uiElementsToEnableDisableFields);
            uiElementsKey.forEach(elementId => {
                let lockAndValidationField = uiElementsToEnableDisableFields[elementId];
                let lockFieldValue = this.domain.getFmeType()[lockAndValidationField.lockField];
                let validateFieldValue = this.domain.getFmeType()[lockAndValidationField.validationField] ?
                    this.domain.getFmeType()[lockAndValidationField.validationField] : "O";
                let requiredFieldValue = this.domain.getFmeType()[lockAndValidationField.requiredField];
                let forceRequiredValue = this.domain.getFmeType()[lockAndValidationField.forceRequiredField];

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

    setElementState(element: string, readOnlyValue: string, validateValue: string, isRequired: string, forceRequired: string) {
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

    readOnlyBasedOnSupplier(element: string): boolean {
        if (!lodash.get(this.domain, 'supplierRestrictionObj.supplierRestricted', false)) {
            return false;
        }
        let supplierFieldId = [ "fmeSupplier" ];
        let disableWhenSupRestricted = [ "siteCode", "fmeContract", "fmeProject", "customerNumber", "customerName" ];
        if ((supplierFieldId.includes(element) && !lodash.get(this.domain, 'supplierRestrictionObj.hasMultipleSupplier', false))
            || disableWhenSupRestricted.includes(element) ) {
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
        uiLayoutUtils.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateFmeType.bind(this));
    }

    updateFmeType() {
        if (this.isWebAdminAndFromUiConfig()) {
            uiLayoutUtils.setValidationTypeOffForAdminDrawerElements(this.adminDrawerView, this.lookUpUIElementById);
            this.updateCustomElementsValidations();
            this.fmeTypeDomain.recordEdited = true;
            this.fmeTypeDomain.saveDataDisable = false;
            this.setValidationTypeBasedOnPoNumber();
            let uiElementsToFmeTypeValidationFields = this.getUiElementsToFmeTypeValidationFields();
            let uiElementsForValidation = Object.keys(uiElementsToFmeTypeValidationFields);
            uiElementsForValidation.forEach(elementId => {
                let validationFields = uiElementsToFmeTypeValidationFields[elementId];
                if (validationFields.lockField) {
                    this.domain.getFmeType()[validationFields.lockField] = this.lookUpUIElementById.get(elementId).isLocked ? "T" : "F";
                }
                if (validationFields.validationField) {
                    this.domain.getFmeType()[validationFields.validationField] = this.lookUpUIElementById.get(elementId).validationType;
                }
                if (validationFields.forceRequiredField) {
                    this.domain.getFmeType()[validationFields.forceRequiredField] = this.lookUpUIElementById.get(elementId).forceRequired;
                }
            });
            this.setIsRequiredBasedOnPoNumber();
            uiLayoutUtils.setValidationIconDisableForAdminDrawerAndEnableForOtherViews(this.adminDrawerView, [this.criticalView, this.partView, this.standardView]);
        }
    }

    setValidationTypeBasedOnPoNumber() {
        this.lookUpUIElementById.get('fmeLn').validationType = this.lookUpUIElementById.get('fmePo').validationType;
        this.lookUpUIElementById.get('releaseNum').validationType = this.lookUpUIElementById.get('fmePo').validationType;
    }

    setIsRequiredBasedOnPoNumber() {
        this.lookUpUIElementById.get('fmePo').isRequired = this.lookUpUIElementById.get('fmePo').validationType == 'V';
        this.lookUpUIElementById.get('fmeLn').isRequired = this.lookUpUIElementById.get('fmePo').validationType == 'V';
        this.lookUpUIElementById.get('releaseNum').isRequired = this.lookUpUIElementById.get('fmePo').validationType == 'V';
    }

    loadUILayoutIdentification() {
        this.defaultUiFields();
        if (!objectIsEmpty(this.domain.getFmeType()) && this.domain.getFmeType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params: LoadLayoutRequestDTO = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getFmeType().type,
                    "typeRev":      this.domain.getFmeType().typeRev,
                    "businessUnit": this.userData.businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && lodash.isString(result.layoutObject)) {
                        let uiLayoutObj = JSON.parse(result.layoutObject);
                        this.domain.uiLayout = result;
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

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.partView, uiLayoutObj.criticalView, uiLayoutObj.standardView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView, this.partView, this.criticalView, this.standardView ]);
        let viewList = [ 'adminDrawerView', 'partView', 'criticalView', 'standardView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName: string, uiLayoutObj, allSavedElements: Map<string | number, TipQaUiElement>, allDefaultElements: Map<string | number, TipQaUiElement>) {
        if (uiLayoutObj[viewName]) {
            this[viewName] = uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
    }

    saveConfiguration() {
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
            "typeCode":     this.domain.getFmeType().type,
            "typeRev":      this.domain.getFmeType().typeRev,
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
                    this.updateFmeType();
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
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() ||  this.fmeTypeDomain?.isScreenReadOnly) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeFmeIdentificationFields() {
        this.getFmeRecordForIdentification();
        if (this.domain.isFmeCreating) {
            this.setDefaultValues();
        }
        this.initializeUILayout();
    }

    setDefaultValues() {
        if (this.domain.isFmeCreating) {
            this.tipSharedService.angularDataService
                .getCurrentDBTime()
                .subscribe(data => {
                    if (data.currentDate) {
                        this.fmeRecord.fmeDateCreat = frmtDateToDate(data.currentDate);
                    }
                });
            this.fmeRecord.fmeInspector = this.userData.loginId;
            this.fmeRecord.releaseNum = 0;
        }
    }

    getReadOnlyFmeRecordOnThisScreen() {
        return lodash.cloneDeep(this.fmeRecord);
    }

    saveData(userAcceptedAllWarnings?: boolean) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let fmeRecordParams: FmeCreateOrUpdateRequestDTO = {
            "fmeRecord":               this.getReadOnlyFmeRecordOnThisScreen() as FmeRecord,
            "isCreating":              this.domain.isFmeCreating,
            "isUpdating":              this.domain.isFmeUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "screenName":              this.name
        };
        this.formatDatesToString(fmeRecordParams.fmeRecord);

        this.failureModeEffectsService.saveOrUpdateFmeRecord(fmeRecordParams).subscribe(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrorsForIdentification(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.saveDataCompleted(data.fmeData, data.fmeListRow, fmeRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.fmeRecord = lodash.cloneDeep(this.domain.getFmeRecord());
                this.loadedPn = this.fmeRecord.fmePn;
                if (this.dmWhereUsedDataChanged) {
                    this.applyDmWhereUsedChanges(this.userData.businessUnit, "FME", this.fmeRecord.fmesn,
                    this.fmeRecord.fmesn, this.fmeRecord.fmePn);
                }
                this.saveCustomElementsData(this.domain.getFmeRecord())
                    .then(() => {
                        if (fmeRecordParams.isCreating) {
                            this.domain.editAfterNavigation = true;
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

    handleValidationErrorsForIdentification(message: string) {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
    }

    populateSupplierSiteCodes(supplierIsReadOnly: boolean) {
        if (this.fmeRecord) {
            this.fmeRecord.supplierList = [];
            this.fmeRecord.siteCodeList = [];
            if (this.userData.suppliers) {
                this.fmeRecord.supplierList = lodash.cloneDeep(this.userData.suppliers);
                if (supplierIsReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.fmeRecord.supplierList.length == 1 && isNullOrEmptyZeroAsNotNull(this.fmeRecord.fmeSupplier)) {
                        this.fmeRecord.fmeSupplier = this.fmeRecord.supplierList[0];
                        this.lookUpUIElementById.get("fmeSupplier").isReadOnly = true;
                    } else if (this.fmeRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1 && isNullOrEmptyZeroAsNotNull(this.fmeRecord.fmeSupplier)) {
                        this.fmeRecord.fmeSupplier = this.userData.restrictSupplier;
                    }
                }
            }
            this.fmeRecord.supplierList.sort();
            this.updateSiteCode(this.lookUpUIElementById.has('siteCode') ? this.lookUpUIElementById.get('siteCode').isReadOnly: false);
        }
    }

    supplierBlurred () {
        this.updateSiteCode(this.lookUpUIElementById.has('siteCode') ? this.lookUpUIElementById.get('siteCode').isReadOnly: false);
    }

    updateSiteCode(siteCodeReadOnly: boolean) {
        if (this.fmeRecord) {
            if (this.userData.restrictSupplier && isNullOrEmptyZeroAsNotNull(this.fmeRecord.siteCode)) {
                this.fmeRecord.siteCodeList = [];
                let fmeSupplier = this.fmeRecord.fmeSupplier;
                this.fmeRecord.siteCodeList = lodash.cloneDeep(this.userData.supplierSiteCodeMap[fmeSupplier]);
                if (siteCodeReadOnly) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.fmeRecord.supplierList.length == 1 && this.fmeRecord.siteCodeList.length == 1) {
                        this.fmeRecord.siteCode = this.fmeRecord.siteCodeList[0];
                        this.lookUpUIElementById.get("siteCode").isReadOnly = true;
                    } else if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                        //Auto select default site code if there is multiple available in list
                        this.fmeRecord.siteCode = this.userData.restrictSupplierSite;
                    }
                }
                //Clear the sitecode on supplier number change
                if (this.fmeRecord.siteCodeList && this.fmeRecord.siteCode && this.fmeRecord.siteCodeList.indexOf(this.fmeRecord.siteCode) < 0) {
                    this.fmeRecord.siteCode = "";
                }
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes(): void {
        if (this.fmeRecord?.fmeSupplier) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.fmeRecord.fmeSupplier
            };
            this.fmeIdentificationService.getSupplierName(params)
                .subscribe(data => {
                    if (data.siteCodeList) {
                        this.fmeRecord.siteCodeList = data.siteCodeList;
                    } else if (this.fmeRecord.siteCode) {
                        this.fmeRecord.siteCodeList = [this.fmeRecord.siteCode];
                    } else {
                        this.fmeRecord.siteCodeList = [];
                    }
                    if (this.fmeRecord.siteCodeList && this.fmeRecord.siteCode && this.fmeRecord.siteCodeList.indexOf(this.fmeRecord.siteCode) < 0) {
                        this.fmeRecord.siteCode = "";
                    }
                });
        }
    }

    openPoNumberFindForm() {
        this.poNumberFindForm.loadComponent().then(component => {
            component.showFindForm(this, true)
        });
    }

    poNumberFindFormGridClickOK(selectedRows: PoNumberFindFormEvent) {
        if (this.fmeRecord && selectedRows && selectedRows.length > 0) {
            this.fmeRecord.fmePo = selectedRows[0].poNumber;
            this.fmeRecord.fmeLn = selectedRows[0].poLine;
            this.fmeRecord.releaseNum = selectedRows[0].releaseNum;
            this.fmeRecord.fmePn = selectedRows[0].partNumber;
            this.fmeRecord.fmeSupplier = selectedRows[0].supplier;
            this.fmeRecord.siteCode = selectedRows[0].siteCode;
            this.updateSiteCode(false);
            this.setSupplierAndSiteCodeReadOnly();
            this.loadPartNumberDetails(this.fmeRecord.fmePn);
            this.partNumberChanged();
            this.focusId = "fmePo";
            this.doFocus();
        }
    }

    openSupPartFindForm() {
        this.focusId = 'fmeSupPn';
        this.alternatePartFindForm.loadComponent().then(component => {
            component.showFindForm(false, this.fmeRecord.fmePn)
        });
    }

    openMfgPartFindForm() {
        this.focusId = 'mfgPartNumber';
        this.alternatePartFindForm.loadComponent().then(component => {
            component.showFindForm(false, this.fmeRecord.fmePn)
        });
    }

    alternatePartGridClickOK(selectedRows: AlternatePartFindFormEvent) {
        if (this.fmeRecord && lodash.size(selectedRows) > 0) {
            if (this.focusId == 'fmeSupPn') {
                this.fmeRecord.fmeSupPn = selectedRows[0].supplierPartNumber;
                this.dataModified();
                this.focusId = "fmeSupPn";
                this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                this.fmeRecord.mfgPartNumber = selectedRows[0].mfgPartNumber;
                this.dataModified();
                this.focusId = "mfgPartNumber";
                this.doFocus();
            }
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0]) {
            if(this.loadedPn !== selectedRows[0].partNumber){
                this.loadPartNumberDetails(selectedRows[0].partNumber);
            }
        }
        this.partNumberChanged();
        this.focusId = "fmePn";
        this.doFocus();
    }

    partInfoFromItemMaster(rec, flowableCustomElements?: ImCustomData[]) {
        if (this.fmeRecord) {
            this.isPrevDrawNumSameToCurDrawNum(this.fmeRecord.fmeDrawNum, rec.drawingNumber);
            this.fmeRecord.fmePn = rec.partNumber;
            this.fmeRecord.partDescription = rec.partDesc;
            this.fmeRecord.fmePnRev = rec.partRevision;
            this.fmeRecord.fmeCommodity = rec.commRefNum;
            this.fmeRecord.fmeModelNumber = rec.modelNumber;
            this.fmeRecord.fmePartCriticality = rec.partCriticalityCode;
            this.fmeRecord.fmeMslLevel = rec.mslLevel;
            this.fmeRecord.productGroup = rec.prodGroup;
            this.fmeRecord.productSubgroup = rec.productSubgroup;
            this.fmeRecord.fmeDrawNum = rec.drawingNumber;
            this.fmeRecord.planner = rec.partPlanner;
            this.fmeRecord.fmeBuyer = rec.partBuyer;
            this.loadedPn = rec.partNumber;
        } else {
            this.loadedPn = "";
        }
        if (!listNullOrEmpty(flowableCustomElements)) {
            this.flowItemMasterCustomDataToFmeRec(flowableCustomElements);
        }
    }

    flowItemMasterCustomDataToFmeRec(flowableCustomElementsData: ImCustomData[]): void {
        // Filter custom elements based on configured elements for this FME type (similar to NC implementation)
        let filteredCustomElements = flowableCustomElementsData.filter(customElement => {
            // Check if the custom element's elementId exists in the current UI layout
            return this.lookUpUIElementById && this.lookUpUIElementById.has(customElement.elementId);
        });
        this.assignCustomDataToElement(filteredCustomElements, false, "G", true);
    }

    isPrevDrawNumSameToCurDrawNum(prevFmeDrawNum: string, curFmeDrawNum: string) {
        if (prevFmeDrawNum !== curFmeDrawNum) {
            this.fmeRecord.fmeDrawRev = "";
        }
    }

    openProductGroupFindForm() {
        this.productGroupFindForm.loadComponent().then(component => {
            component.showFindForm(false)
        });
    }

    productGroupFindFormGridClickOK(selectedRows: ProductGroupFindFormEvent) {
        if (this.fmeRecord && selectedRows && selectedRows.length > 0) {
            this.fmeRecord.productGroup = selectedRows[0].productGroup;
            this.dataModified();
            this.focusId = "productGroup";
            this.doFocus();
        }
    }

    openProductSubGroupFindForm() {
        this.productSubGroupFindForm.loadComponent().then(component => {
            component.showFindForm(false)
        });
    }

    productSubGroupFindFormGridClickOK(selectedRows: ProductSubGroupFindFormEvent) {
        if (this.fmeRecord && selectedRows && selectedRows.length > 0) {
            this.fmeRecord.productSubgroup = selectedRows[0].productSubgroup;
            this.dataModified();
            this.focusId = "productSubgroup";
            this.doFocus();
        }
    }

    openContractFindForm() {
        this.contractFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    contractFindFormGridClickOK(selectedRows: ContractFindFormEvent) {
        if (this.fmeRecord && selectedRows && selectedRows.length > 0) {
            this.fmeRecord.fmeContract = selectedRows[0].contract;
            if (selectedRows[0].project) {
                this.fmeRecord.fmeProject = selectedRows[0].project;
            }
            this.fmeRecord.fmePriority = selectedRows[0].priorityRating;
            this.dataModified();
            this.focusId = "fmeContract";
            this.doFocus();
        }
    }

    openProjectFindForm() {
        this.projectFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    projectFindFormGridClickOK(projectRows: ProjectFindFormEvent) {
        if (this.fmeRecord && projectRows && projectRows.length > 0) {
            this.fmeRecord.fmeProject = projectRows[0].project;
            this.fmeRecord.fmePriority = projectRows[0].priorityRating;
            if (projectRows[0].contract) {
                this.fmeRecord.fmeContract = projectRows[0].contract;
            }
            this.fmeRecord.fmeProjectDesc = projectRows[0].projectDesc;
            this.dataModified();
            this.focusId = "fmeProject";
            this.doFocus();
        }
    }

    openProgramFindForm() {
        let findFormParams = {
            "moduleType": "FME",
            "useContractToProgram": "F",
            "contract": "",
            "useProjectToProgram": "F",
            "project": this.fmeRecord.fmeProject ? this.fmeRecord.fmeProject : ''
        };
        this.programFindForm.loadComponent().then(component => {
            component.showFindForm(findFormParams, false)
        });
    }

    programFindFormGridClickOK(programRows: ProgramFindFormEvent) {
        if (this.fmeRecord && programRows && programRows.length > 0) {
            this.fmeRecord.fmeProgramcode = programRows[0].programCode;
            this.dataModified();
            this.focusId = "fmeProgramcode";
            this.doFocus();
        }
    }

    openCustomerFindForm(focusId: string) {
        this.focusId = focusId;
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    customerFindFormGridClickOK(selectedRows: CustomerFindFormEvent) {
        if (this.fmeRecord && selectedRows && selectedRows.length > 0) {
            this.fmeRecord.customerNumber = selectedRows[0].customer;
            this.fmeRecord.customerName = selectedRows[0].customerName;
            this.dataModified();
            this.doFocus();
        }
    }

    openLoginIdFindForm() {
        this.findFormLoaded.workSupervisor = true;
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        if (this.fmeRecord && rows && rows.length > 0) {
            if (this.findFormLoaded.workSupervisor) {
                this.fmeRecord.workSupervisor = rows[0].loginId;
                this.findFormLoaded.workSupervisor = false;
            } else if (this.findFormLoaded.owner) {
                this.fmeRecord.owner = rows[0].loginId;
                this.findFormLoaded.owner = false;
                this.isOwnerValid = true;
            }
        }
        this.dataModified();
    }

    loadPartNumberDetails(partNumber: string) {
        if (partNumber) {
            let params: ItemMasterRequestDTO = {
                "partNumber":                  partNumber,
                "businessUnit":                this.userData.businessUnit,
                "fetchFlowableCustomElements": true
            };
            this.fmeIdentificationService.getItemMaster(params).subscribe(data => {
                if (data.itemMaster) {
                    this.partInfoFromItemMaster(data.itemMaster, data.flowableCustomElements);
                }
            });
        }
    }

    openSupplierFindForm() {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        if (this.fmeRecord && supplierRowData && supplierRowData.length > 0) {
            this.fmeRecord.fmeSupplier = supplierRowData[0].supplierNumber;
            this.fmeRecord.siteCode = supplierRowData[0].siteCode;
            this.updateSiteCode(false);
            this.focusId = "fmeSupplier";
            this.doFocus();
            this.dataModified();
        }
    }

    lookupPartNumber() {
        if (this.loadedPn !== this.fmeRecord.fmePn) {
            if (this.fmeRecord && this.fmeRecord.fmePn) {
                let params: ItemMasterRequestDTO = {
                    "partNumber": this.fmeRecord.fmePn,
                    "businessUnit": this.userData.businessUnit,
                    "fetchFlowableCustomElements": true
                };
                this.fmeIdentificationService.getItemMaster(params)
                    .subscribe(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message);
                        } else if (data.itemMaster) {
                            this.partInfoFromItemMaster(data.itemMaster, data.flowableCustomElements);
                        } else {
                            this.loadedPn = this.fmeRecord.fmPn;
                        }
                        this.dataModified();
                    });
            } else {
                this.partInfoFromItemMaster({});
                this.loadedPn = "";
            }
        }
    }

    drilldownSupervisor() {
        if (this.fmeRecord) {
            this.viewInfoDrilldown(this.fmeRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    drilldownBuyer() {
        if (this.fmeRecord) {
            this.viewInfoDrilldown(this.fmeRecord.fmeBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
        }
    }

    drilldownPlanner() {
        if (this.fmeRecord) {
            this.viewInfoDrilldown(this.fmeRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
        }
    }

    supplierDrillDownOpen() {
        if (this.fmeRecord) {
            this.viewInfoDrilldown(this.fmeRecord.fmeSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.fmeRecord.siteCode);
        }
    }

    partNumberDrillDownOpen() {
        if (this.fmeRecord) {
            this.viewInfoDrilldown(this.fmeRecord.fmePn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
        }
    }

    ownerDrillDownOpen() {
        if (this.fmeRecord) {
            this.viewInfoDrilldown(this.fmeRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    //Author
    drilldownFmeInspector() {
        if (this.fmeRecord) {
            this.viewInfoDrilldown(this.fmeRecord.fmeInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    drilldownRevisedBy() {
        if (this.fmeRecord) {
            this.viewInfoDrilldown(this.fmeRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    makeFmeTypeValidationFieldsObject(lockField: string, validationField: string, requiredField: string, forceRequiredField?: string) {
        return { lockField, validationField, requiredField, forceRequiredField };
    }

    getUiElementsToFmeTypeValidationFields() {
        return {
            "fmeSummary":     this.makeFmeTypeValidationFieldsObject(null, null, null, "forceFmeSummary"),
            "fmePo":          this.makeFmeTypeValidationFieldsObject("lockPoFld", "poNumberValidate", null),
            "fmeLn":          this.makeFmeTypeValidationFieldsObject("lockPoLineFld", "poNumberValidate", null),
            "releaseNum":     this.makeFmeTypeValidationFieldsObject(null, "poNumberValidate", null),
            "fmeSupplier":    this.makeFmeTypeValidationFieldsObject("lockSupplierFld", "snValidate", null),
            "siteCode":       this.makeFmeTypeValidationFieldsObject("lockSiteCode", null, null),
            "fmePn":          this.makeFmeTypeValidationFieldsObject("lockPnFld", "pnValidate", null),
            "fmeContract":    this.makeFmeTypeValidationFieldsObject("lockContractFld", "contractValidate", null),
            "fmeProject":     this.makeFmeTypeValidationFieldsObject("lockProjectFld", "projectValidate", null),
            "fmeProgramcode": this.makeFmeTypeValidationFieldsObject("lockProgramFld", "programValidate", null),
            "planner":        this.makeFmeTypeValidationFieldsObject("lockPlannerFld", null, null),
            "fmeBuyer":       this.makeFmeTypeValidationFieldsObject("lockBuyerFld", null, null),
            "customerNumber": this.makeFmeTypeValidationFieldsObject("lockCustomerNumber", "customerNumberValidate", null),
            "customerName":   this.makeFmeTypeValidationFieldsObject("lockCustomerName", "customerNameValidate", null)
        };
    }

    defaultUiFields() {
        this.adminDrawerView = [
            {
                "id":                      "fmeProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeProjectDesc",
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "customerName",
                "ngClickEvent":            this.openCustomerFindForm.bind(this, "customerName"),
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
                "id":                      "fmeSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "FME_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "maxlength":               255,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeSummary",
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
                "id":                      "fmePo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmePo",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "ngClickEvent":            this.openPoNumberFindForm.bind(this),
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "fmeLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeLn",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "minimum":                 0,
                "maxlength":               10,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_LINE_NUMBER"
            },
            {
                "id":                      "releaseNum",
                "elementType":             "number",
                "displayLabelID":          "RELEASE_NUM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "releaseNum",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngFocusEvent":            this.lookUpPODetailsBeforeUpdate.bind(this),
                "ngBlurEvent":             this.lookUpPODetails.bind(this),
                "minimum":                 0,
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "fmeSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeSupPn",
                "ngChangeEvent":       this.dataModified.bind(this),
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
                "id":                      "fmeSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeSupplier",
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "siteCode",
                "dropdownselection":       "siteCodeList",
                "ngChangeEvent":       this.dataModified.bind(this),
                "maxlength":               15,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "fmeDateCreat",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeDateCreat",
                "ngChangeEvent":       this.dataModified.bind(this),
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "mfgPartNumber",
                "ngChangeEvent":       this.dataModified.bind(this),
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
        this.partView = [
            {
                "id":                      "fmePn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmePn",
                "ngClickEvent":            this.openPartNumberFindForm.bind(this),
                "ngChangeEvent":           this.partNumberChanged.bind(this),
                "ngBlurEvent":             this.lookupPartNumber.bind(this),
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "partDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "fmePnRev",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmePnRev",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "fmeCommodity",
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.44
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeCommodity",
                "maxlength":               81,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "fmeModelNumber",
                "elementType":             "input",
                "displayLabelID":          "END_USE_PART_MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.47
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeModelNumber",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id":                      "fmePartCriticality",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.50
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmePartCriticality",
                "maxlength":               15,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_CRITICALITY"
            },
            {
                "id":                      "fmeMslLevel",
                "elementType":             "input",
                "displayLabelID":          "MOISTURE_SENSITIVITY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.53
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeMslLevel",
                "maxlength":               2,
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "productGroup",
                "ngChangeEvent":       this.dataModified.bind(this),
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
                "isReadOnly":              true,
                "dataSource":              this.fmeRecord,
                "bindValue":               "productSubgroup",
                "ngChangeEvent":       this.dataModified.bind(this),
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "alternate",
                "ngChangeEvent":       this.dataModified.bind(this),
                "maxlength":               60,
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
                "id":                      "fmeContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeContract",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openContractFindForm.bind(this),
                "ngBlurEvent":             this.getContractData.bind(this),
                "maxlength":               130,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "fmeProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeProject",
                "ngClickEvent":            this.openProjectFindForm.bind(this),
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
                "id":                      "fmePriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmePriority",
                "ngChangeEvent":       this.dataModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "fmeProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeProgramcode",
                "ngChangeEvent":       this.dataModified.bind(this),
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
                "id":                      "fmeDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0007.63
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeDrawNum",
                "ngChangeEvent":       this.fmeDrawNumModified.bind(this),
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_NUMBER"
            },
            {
                "id":                      "fmeDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeDrawRev",
                "ngChangeEvent":       this.dataModified.bind(this),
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "planner",
                "ngChangeEvent":       this.dataModified.bind(this),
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
                "id":                      "fmeBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeBuyer",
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
                "id":                      "fmeInspector",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0006.07
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.fmeRecord,
                "bindValue":               "fmeInspector",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownFmeInspector.bind(this),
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
                "dataSource":              this.fmeRecord,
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
                "dataSource":              this.fmeRecord,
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "customerNumber",
                "ngClickEvent":            this.openCustomerFindForm.bind(this, "customerNumber"),
                "ngChangeEvent":       this.dataModified.bind(this),
                "ngBlurEvent":             () => populateCustomerName(this.fmeRecord, this.angularDataService),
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "salesOrderNumber",
                "ngChangeEvent":       this.dataModified.bind(this),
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
                "dataSource":              this.fmeRecord,
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEvent":       this.dataModified.bind(this),
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             'SALES_ORDER_LINE_ITEM'
            }
        ];

        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() ||  this.fmeTypeDomain?.isScreenReadOnly) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            uiLayoutUtils.disableValidationIcons(this.criticalView);
            uiLayoutUtils.disableValidationIcons(this.partView);
            uiLayoutUtils.disableValidationIcons(this.standardView);
        }

        if (this.isFromUIConfig && this.fmeTypeDomain) {
            [ ...this.criticalView,
                ...this.partView,
                ...this.standardView
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.fmeTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.fmeTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    fmeDrawNumModified () {
        this.fmeRecord.fmeDrawRev = null;
        this.dataModified();
    }

    getProjectData() {
        if (!isNullOrEmpty(this.fmeRecord.fmeProject)) {
            let params: FindFormProjectListRequestDTO = {
                "project":      this.fmeRecord.fmeProject,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.getProjectList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.fmeRecord.fmeContract = projectList[0].contract;
                        }
                        this.fmeRecord.fmePriority = projectList[0].priorityRating;
                        this.fmeRecord.fmeProjectDesc = projectList[0].projectDesc;
                    } else {
                        this.fmeRecord.fmeContract = '';
                        this.fmeRecord.fmePriority = '';
                        this.fmeRecord.fmeProjectDesc = '';
                    }
                }
            });
        }
    }

    getContractData() {
        if (!isNullOrEmpty(this.fmeRecord.fmeContract)) {
            let params: FindFormProjectListRequestDTO = {
                "contract":     this.fmeRecord.fmeContract,
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.getProjectList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].project) {
                            this.fmeRecord.fmeProject = projectList[0].project;
                        }
                        this.fmeRecord.fmePriority = projectList[0].priorityRating;
                    }
                }
            });
        }
    }
    disableAllValidationIcons() {
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            uiLayoutUtils.disableValidationIcons(this.criticalView);
            uiLayoutUtils.disableValidationIcons(this.partView);
            uiLayoutUtils.disableValidationIcons(this.standardView);
        }
    }

    partNumberChanged(): void {
        this.dmWhereUsedDataChanged = true;
        this.dataModified();
    }

    lookUpPODetails() {
        if (this.isPoValuesUpdated()) {
            if (this.validatePoValues()) {
                this.loadPOAndAssociatedDetails(["V", "N", "L"].includes(this.domain.getFmeType()?.poNumberValidate));
            }
        }
    }

    lookUpPODetailsBeforeUpdate() {
        this.originalPONumber = this.fmeRecord.fmePo;
        this.originalPOLineNumber = this.fmeRecord.fmeLn;
        this.originalReleaseNumber = this.fmeRecord.releaseNum;
    }

    loadPOAndAssociatedDetails(shouldDisplayValidation: boolean) {
        let params: PartNumberRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "poNumber": (this.fmeRecord.fmePo).toUpperCase(),
            "poLine": this.fmeRecord.fmeLn,
            "releaseNum": this.fmeRecord.releaseNum
        };

        this.fmeIdentificationService.validatePO(params)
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
                            if (this.domain.getFmeType()?.poNumberValidate === 'L') {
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

    poValidationSuccess(data: PartNumberResponseDTO) {
        this.fmeRecord.fmeSupplier = data.supplier;
        this.fmeRecord.siteCode = data.siteCode;
        this.updateSiteCode(false);
        this.setSupplierAndSiteCodeReadOnly();
        if (data.partNumber && data.partNumber !== this.fmeRecord.fmePn) {
            this.fmeRecord.fmePn = data.partNumber;
            this.loadPartNumberDetails(this.fmeRecord.fmePn);
            this.partNumberChanged();
        }
    }

    poValidationFailure(): void {
        this.clearSupplierAndSiteCode();
    }

    clearSupplierAndSiteCode() {
        this.fmeRecord.fmeSupplier = "";
        this.fmeRecord.siteCode = "";
        this.updateSupplierAndSiteCodeStatus();
    }

    setSupplierAndSiteCodeReadOnly() {
        if (this.validatePoValues()) {
            if (this.lookUpUIElementById.has("fmeSupplier")) {
                this.lookUpUIElementById.get("fmeSupplier").isReadOnly = true;
            }
            if (this.lookUpUIElementById.has("siteCode")) {
                this.lookUpUIElementById.get("siteCode").isReadOnly = true;
            }
        }
    }

    updateSupplierAndSiteCodeStatus() {
        if (this.lookUpUIElementById.has("fmeSupplier")) {
            this.lookUpUIElementById.get("fmeSupplier").isReadOnly = this.readOnlyBasedOnSupplier("fmeSupplier") || this.isIdentificationViewOnly();
        }
        if (this.lookUpUIElementById.has("siteCode")) {
            this.lookUpUIElementById.get("siteCode").isReadOnly = this.readOnlyBasedOnSupplier("siteCode") || this.isIdentificationViewOnly();
        }
    }

    setSupplierAndSiteCodeReadOnlyBasedOnPO() {
        if (this.validatePoValues()) {
            this.setSupplierAndSiteCodeReadOnly();
        } else {
            this.updateSupplierAndSiteCodeStatus();
        }
    }

    validatePoValues(): boolean {
        return (this.fmeRecord?.fmePo && this.fmeRecord.fmeLn != null && this.fmeRecord.releaseNum != null);
    }

    isPoValuesUpdated(): boolean {
        return (this.fmeRecord.fmePo != this.originalPONumber || this.fmeRecord.fmeLn != this.originalPOLineNumber || this.fmeRecord.releaseNum != this.originalReleaseNumber);
    }
}

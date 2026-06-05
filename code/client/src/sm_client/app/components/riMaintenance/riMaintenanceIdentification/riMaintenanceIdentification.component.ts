// LINT_TAG B98A208AAC3DD8DBB56CA4822911B4DABCDC3C44FF3D778D3D2602B29FBDA712
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RiMaintenanceCommonController } from '../riMaintenanceCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ReceivingMaintenanceService } from '../riMaintenance.service';
import { ReceivingInspectionIdentificationService } from './riMaintenanceIdentification.service';
import { RiMaintenanceDomain } from '../riMaintenance.domain';
import { RiParametersDomain } from '../../riAdministration/riParameters/riParameters.domain';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipQaUiElement, TipQaUiEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipUiSortableOptions, TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { AlternatePartFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ContractFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { ProjectFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ProgramFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { FactoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { PartCriticalityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component';
import { PartFamilyFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { PartGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { WarehouseFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { RiAuditTrail, RiAuditTrailModalParams } from '../../receivingInspection/receivingInspectionModals/RiAuditTrail/RiAuditTrail.component';
import { RiRecord } from 'src/sm_client/app/common/dataservice/domain/riRecord.model';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';
import { LocationFactoryRelDTO } from 'src/sm_client/app/common/dataservice/dto/locationFactoryRelDTO.model';
import { getCustomerName, populateCustomerName } from 'src/sm_client/app/utils/customerUtils';
import { ItemMasterDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterDTO.model';
import { firstValueFrom } from 'rxjs';
import { PartNumberResponseDTO } from 'src/sm_client/app/common/dataservice/dto/partNumberResponseDTO.model';
import { RiCustomDataSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCustomDataSaveRequestDTO.model';
import { NcCustomElementDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncCustomElementDataDTO.model';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { AttachmentModuleName } from '../../baseComponent.controller';
import { TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { TipValidationTypeInfoComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component';
@Component({
	selector: 'ri-maintenance-identification',
	templateUrl: './riMaintenanceIdentification.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiComponent,
        TipValidationTypeInfoComponent,
        PoNumberFindFormComponent,
        TipZoomMemoFormComponent,
        AlternatePartFindFormComponent,
        PartNumberFindFormComponent,
        ContractFindFormComponent,
        ProjectFindFormComponent,
        ProgramFindFormComponent,
        CustomerFindFormComponent,
        LoginIdFindFormComponent,
        SupplierFindFormComponent,
        TipInfoDrilldownComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        WorkOrderFindFormComponent,
        ManufacturerFindFormComponent,
        CommodityFindFormComponent,
        PartCriticalityFindFormComponent,
        PartFamilyFindFormComponent,
        PartGroupFindFormComponent,
        WarehouseFindFormComponent,
        TipAdminUiDrawerComponent,
        RiAuditTrail,
        TipUiSortableComponent
    ]
})
export class RiMaintenanceIdentification extends RiMaintenanceCommonController implements OnInit, OnDestroy {
    riMaintenanceIdentificationService: ReceivingInspectionIdentificationService;
    isFromRiUIConfig:boolean;
    domain: RiMaintenanceDomain;
    riParametersDomain: RiParametersDomain;
    editAccessBasedOnModuleSetup: boolean;
    findFormLoaded: any;
    criticalView: TipQaUiElement[] = [];
    partView: TipQaUiElement[] = [];
    standardView: TipQaUiElement[] = [];
    revisionView: TipQaUiElement[] = [];
    RIDrawerView: TipQaUiElement[] = [];
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    sortableOptionsRevisionView: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsRIDrawer: TipUiSortableOptions;
    receiving: boolean;
    updating: boolean;
    focusId:string;
    supplierFieldReadOnly: boolean;
    customDataDivArray: string[];
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    loadedPartNumber: string;

    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;

    riAuditTrailModal = new LazyLoadedChildHelper<RiAuditTrail>();
    @ViewChild(RiAuditTrail) set riAuditTrailInit(element: RiAuditTrail) {
        this.riAuditTrailModal.componentSetter(element);
    }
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

    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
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

    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(element);
    }
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(element);
    }

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }
    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    @ViewChild(ManufacturerFindFormComponent) set manufacturerFindFormInit(element: ManufacturerFindFormComponent) {
        this.manufacturerFindForm.componentSetter(element);
    }

    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        this.commodityFindForm.componentSetter(element);
    }

    partCriticalityFindForm = new LazyLoadedChildHelper<PartCriticalityFindFormComponent>();
    @ViewChild(PartCriticalityFindFormComponent) set partCriticalityFindFormInit(element: PartCriticalityFindFormComponent) {
        this.partCriticalityFindForm.componentSetter(element);
    }
    partFamilyFindForm = new LazyLoadedChildHelper<PartFamilyFindFormComponent>();
    @ViewChild(PartFamilyFindFormComponent) set partFamilyFindFormInit(element: PartFamilyFindFormComponent) {
        this.partFamilyFindForm.componentSetter(element);
    }

    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormInit(element: PartGroupFindFormComponent) {
        this.partGroupFindForm.componentSetter(element);
    }

    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    @ViewChild(WarehouseFindFormComponent) set warehouseFindFormInit(element: WarehouseFindFormComponent) {
        this.warehouseFindForm.componentSetter(element);
    }

    alternatePartFindForm = new LazyLoadedChildHelper<AlternatePartFindFormComponent>();
    @ViewChild(AlternatePartFindFormComponent) set alternatePartFindFormInit(element: AlternatePartFindFormComponent) {
        this.alternatePartFindForm.componentSetter(element);
    }

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set inforDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    zoomElement: TipQaUiElement;

    @ViewChild(TipAdminUiDrawerComponent) set adminUiDrawerInit(element: TipAdminUiDrawerComponent) {
        if(element) {
            element.handleAdminUIPaneOpenClose('RIIdentificationParentId', false);
        }
    }

    stateParams:any;

    constructor(riMaintenanceIdentificationService: ReceivingInspectionIdentificationService, riMaintenanceDomain:RiMaintenanceDomain, riMaintenanceService: ReceivingMaintenanceService, riParametersDomain: RiParametersDomain, tipSharedService:TipSharedService, router: Router) {
        super("riMaintenanceIdentification", riMaintenanceService, riMaintenanceDomain,tipSharedService, router);

        this.riMaintenanceIdentificationService = riMaintenanceIdentificationService;
        this.riMaintenanceService = riMaintenanceService;
        this.domain = riMaintenanceDomain;
        this.riParametersDomain = riParametersDomain;

        // Initialize custom elements properties
        this.customDataDivArray = [];
        this.hasCustomElement = false;
        this.isCustomElementUpdated = false;

    }

    ngOnInit(): void {
        super.onInit();
        this.isFromRiUIConfig = false;
        this.supplierFieldReadOnly = false;
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        if (this.tipSharedService.stateInfoService.stateInfo.currentState.includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();

            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        }
        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);

        this.domain.isFieldsReadOnly = !this.domain.recordNew && (this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.riIdentRec.riRecord) || this.domain.riIdentRec.riRecord.inspStatus != 'W' || !this.editAccessBasedOnModuleSetup);

        this.subscribeToEventQueueService(this.domain, "RI_MAINTENANCE_RECORD_CHANGED", (event) => {
            this.isSupplierFieldReadOnly().then(() => {
                this.initializeRiIdentificationFields(!this.domain.isRecordSaving, true);
            	this.domain.isRecordSaving = false;
            }).catch((error) => {
                console.error('Error in isSupplierFieldReadOnly:', error);
                this.initializeRiIdentificationFields(!this.domain.isRecordSaving, true);
                this.domain.isRecordSaving = false;
            })
        });

        this.subscribeToEventQueueService(this.domain, "RI_MAINTENANCE_INITIALIZE_LAYOUT", (event) => {
            this.initializeUILayout(true);
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_RI_MAINTENANCE_CHANGES", (event) => {
            this.initializeRiIdentificationFields(true, true);
            this.loadRiComment();
        });

        this.subscribeToEventQueueService(this.domain, "RI_MAINTENANCE_RECORD_SAVED", (event) => {
            try {
                if (this.hasCustomElement && this.domain.customElementData) {
                    this.saveCustomElementsData().then(() => {
                        this.domain.isRecordSaving = false;
                    }).catch((error) => {
                        console.error('Error saving custom elements:', error);
                        this.domain.isRecordSaving = false;
                    });
                } else {
                    this.domain.isRecordSaving = false;
                }
            } catch (error) {
                console.error('Error in custom element save process:', error);
                this.domain.isRecordSaving = false;
            }
        });


        this.subscribeToEventQueueService(this.domain, "RI_SETUP_LOADED", (event) => {
            this.initializeUILayout(true);

        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_RI_PARAMETERS_CHANGES", (event) => {
            this.initializeUILayout(true);
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);

        });

        this.subscribeToEventQueueService(this.domain, "CREATE_RI_PARAMETER_REVISION", (event) => {
            this.initializeUILayout(true);

        });

        this.subscribeToEventQueueService(this.domain, "SAVE_RI_MAINTENANCE_CHANGES", (event) => {
            this.initializeUILayout(true);

        });

        this.initializeUILayout(true);

        let customerNamePromise: Promise<String> = Promise.resolve(
            isNullOrUndefined(this.domain.modifiedRiIdentRec.riRecord.customerName) || this.stateParams.createNewRecord ?
                            null : this.domain.modifiedRiIdentRec.riRecord.customerName);
        if (this.stateParams?.createNewRecord && this.stateParams?.createInspOrigin) {
            customerNamePromise = this.actuallyCreateNewRecord(this.stateParams.createInspOrigin);
        }

        customerNamePromise.then((customerName) => {
            this.domain.modifiedRiIdentRec.riRecord.customerName = customerName;
            if (this.domain.recordNew || !this.objectIsEmpty(this.domain.currentSelectedRI)) {
                this.isSupplierFieldReadOnly().then(() => {
                    this.initializeRiIdentificationFields(!this.domain.recordNew, true);
                }).catch((error) => {
                    console.error('Error in isSupplierFieldReadOnly:', error);
                    this.initializeRiIdentificationFields(!this.domain.recordNew, true);
                })
            }

            if (this.stateParams?.focusId) {
                setTimeout(() => {
                    $(`#${this.tipSharedService.stateInfoService.stateInfo.currentStateParams.focusId}`).focus();
                }, 500);
            }

            this.findFormLoaded = {
                "infoDrillDown": true
            };
        });
        this.loadedPartNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }

    initializeRiIdentificationFields(shouldLoadCustomElement: boolean, shouldLoadCustomElementData: boolean) {
        this.domain.isFieldsReadOnly = !this.domain.recordNew && (this.domain.isScreenReadOnly || this.domain.isRecordInactive());
        this.initializeUILayout(shouldLoadCustomElement).then(() => {
            if(shouldLoadCustomElementData) {
                this.loadCustomElementsData();
            }
        });
    }

    actuallyCreateNewRecord(createInspOrigin): Promise<String> {
        this.domain.modifiedRiIdentRec = {
            "riRecord": {
                "inspOrigin":         createInspOrigin,
                "inspStatus":         'W',
                "isSerialized":       'F',
                "lotQty":             0,
                "qtyOpen":            0,
                "qtyAccepted":        0,
                "qtyRejected":        0,
                "qtyScrap":           0,
                "qtyMrb":             0,
                "qtyDestroyed":       0,
                "qtyStocked":         0,
                "fromHost":           'F',
                "inspBy":             '',
                "country":            '',
                "countryOfMelt":      '',
                "unitOfMeasure":      '',
                // poUnitCode: 0, // No field found
                "timeSpent":          0,
                "srcFullyReceived":   'F',
                "auditCommentsMtsn":  0,
                "dateRec":            null,
                "dateInsp":           null,
                "dateCompleted":      null,
                "dateDue":            null,
                "rstatus":            'A',
                "serializedDateCd":   'F',
                "reinspect":          'F',
                "attachmentGrp":      0,
                "usedInZ14Samp":      'F',
                "usedInAutoSamp":     'F',
                "autoReceiver":       'F',
                "revision":           0,
                "isKeyDataModified":  'F',
                "hasInspectorAttach": 'F',
                "isLotControlled":    'F',
                "isLotSerial":        'F',
                "purchDetailViewed":  'F',
                "purchAttachmentGrp": 0,
                "usedIn1916Samp":     'F',
                "snPattern":          '',
                "customerNumber":     this.userData.restrictCustomer ? this.userData.restrictCustomer : null,
                "customerName":       null,
                "inspRequired":       'T',
                "businessUnit":       this.userData.businessUnit
            },
            "trace": {
                "serialFromHost":    false,
                "lotFromHost":       false,
                "dateFromHost":      false,
                "heatFromHost":      false,
                "traceFromHost":     false,
                "systemLotFromHost": false
            }
        };
        this.domain.recordNew = true;
        this.valueChanged();
        if(!isNullOrEmptyString(this.userData.restrictCustomer)) {
            return getCustomerName(this.userData.restrictCustomer, this.userData.businessUnit, this.angularDataService);
        } else {
            return Promise.resolve("");
        }
    }

    initializeUILayout(shouldLoadCustomElements: boolean) {
        return this.loadLayout(shouldLoadCustomElements).then(()=>{
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.RIDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.revisionView);
            let combinedArrayOfAllSection = [ this.RIDrawerView, this.criticalView, this.revisionView ];
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.validateSupplierAndGetSiteCodes();
            if (this.isFromRiUIConfig) {
                this.uiConfigSetup(); //Only for Ri Setup
            } else {
                this.enableDisableFields();
            }
        });
    }

    loadCustomElements(isFieldReadOnly = false) {
        let params = {
            "moduleFk":     1,
            "moduleRev":    this.domain.riSetup.risetupSn,
            "moduleSn":     this.domain.riSetup.risetupSn,
            "businessUnit": this.userData.businessUnit,
            "moduleName":   "RI",
            "screenName":   "receivingInspectionIdentification"
        };
        this.domain.customElementData = {};
        if (params.moduleFk && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.riMaintenanceService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.customDataDivArray = [];
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i], isFieldReadOnly);
                            this.RIDrawerView.push(data.elements[i]);
                            this.customDataDivArray.push(data.elements[i].id);
                        }
                    }
                }
                return new Promise<any>((resolve) => { resolve([]) })
            });
        } else {
            return new Promise<any>((resolve) => { resolve([]) })
        }
    }

    loadCustomElementsData() {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById.get(key).elementId);
                }
            }
        }

        let risn = null;
        let businessUnit = null;
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.risn) {
            risn = this.domain.modifiedRiIdentRec.riRecord.risn;
            businessUnit = this.domain.modifiedRiIdentRec.riRecord.businessUnit;
        } else if (this.domain.riIdentRec && this.domain.riIdentRec.riRecord && this.domain.riIdentRec.riRecord.risn) {
            risn = this.domain.riIdentRec.riRecord.risn;
            businessUnit = this.domain.riIdentRec.riRecord.businessUnit;
        }

        this.clearCustomDataElementValues(this.lookUpUIElementById);

        if (risn != null && elementIdList.length > 0) {
            let params = {
                "elementId":    elementIdList,
                "risn":         risn,
                "screenName":   "receivingInspectionIdentification",
                "businessUnit": businessUnit
            };
            return this.riMaintenanceService.getSavedCustomElementDataForRi(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData && data.customElementsData.length > 0) {
                        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(data.customElementsData);
                        this.assignCustomDataToElement(data.customElementsData, false, null, false);
                    } else {
                        // Try to flow data from item master if we have a part number
                        let partNumber = null;
                        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.partNumber) {
                            partNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
                        } else if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.partNumber) {
                            partNumber = this.domain.currentSelectedRI.partNumber;
                        }
                    }
                }
            });
        }
    }

    saveCustomElementsData() {
        let dataToSave: NcCustomElementDataDTO[] = this.createCustomElemenetDataDto();
        return new Promise((resolve, reject) => {
            if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.risn) {
                let params: RiCustomDataSaveRequestDTO = {
                    "customElementsData": dataToSave,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "risn":               this.domain.modifiedRiIdentRec.riRecord.risn,
                    "screenName":         "receivingInspectionIdentification"
                };
                this.riMaintenanceService.saveCustomElementDataForRi(params).subscribe(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.initializeRiIdentificationFields(true, true);
                    resolve([]);
                });
            } else {
                resolve([]);
            }
        });
    }

    updateCustomElementValidations(self) {
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (this.lookUpUIElementById.get(key).isCustomElement) {
                    if (this.name == "riMaintenanceIdentification") {
                        if (this.lookUpUIElementById.get(key).orignalCanFlowOver != this.lookUpUIElementById.get(key).canFlowOver) {
                            this.lookUpUIElementById.get(key).orignalCanFlowOver = this.lookUpUIElementById.get(key).canFlowOver;
                            this.isCustomElementUpdated = true;
                        }
                        if (this.lookUpUIElementById.get(key).orignalIsLocked != this.lookUpUIElementById.get(key).isLocked) {
                            this.lookUpUIElementById.get(key).orignalIsLocked = this.lookUpUIElementById.get(key).isLocked;
                            this.isCustomElementUpdated = true;
                        }
                    }
                }
            }
        }
    }

    prepareElementToDisplay(elementToView, isFieldReadOnly = false) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        isFieldReadOnly = isFieldReadOnly || this.isFromRiUIConfig || this.domain.isScreenReadOnly;
        elementToView.isReadOnly = isFieldReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;

        if (this.name == "riMaintenanceIdentification") {
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            elementToView.isLocked = elementToView.isLocked === "T" ? true : false;
            elementToView.orignalCanFlowOver = lodash.cloneDeep(elementToView.canFlowOver);
            elementToView.originalIsLocked = lodash.cloneDeep(elementToView.isLocked);
        }

        if (!this.domain.customElementData[elementToView.elementId]) {
            this.domain.customElementData[elementToView.elementId] = '';
        }

        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }

        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isFieldReadOnly);
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }

        elementToView.dataSource = this.domain.customElementData;
        elementToView.bindValue = elementToView.elementId;
        elementToView.ngChangeEvent = this.valueChanged.bind(this);
    }

    clearCustomDataElementValues(lookUpUIElementById) {
        if (lookUpUIElementById) {
            for (let key of lookUpUIElementById.keys()) {
                if (lookUpUIElementById.get(key) && lookUpUIElementById.get(key).isCustomElement) {
                    let elementId = lookUpUIElementById.get(key).elementId;
                    switch (lookUpUIElementById.get(key).elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            this.domain.customElementData[elementId] = '';
                            break;
                        case 'datetimepicker':
                        case 'datetimewithstamp':
                            this.domain.customElementData[elementId] = null;
                            break;
                        default:
                            this.domain.customElementData[elementId] = '';
                            break;
                    }
                }
            }
        }
    }

    assignCustomDataToElement(dataFromDb, validationOnly?: boolean, moduleName?: string, isFromOtherModule?: boolean): any {
        let customElementData = validationOnly ? {} : this.domain.customElementData;
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let key of this.lookUpUIElementById.keys()) {
                    let value = this.lookUpUIElementById.get(key);
                    if (dataFromDb[i].elementId == value.elementId) {
                        switch (value.elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'receiverInterface':
                                // For flowable custom elements, use textValue; for saved data, use elementValue
                                let valueToSet = dataFromDb[i].textValue || dataFromDb[i].elementValue;
                                customElementData[dataFromDb[i].elementId] = valueToSet;
                                console.log(`Setting dropdown custom element ${dataFromDb[i].elementId} to value: ${valueToSet}`);
                                break;
                             case 'radiogroup':
                                customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue? dataFromDb[i].textValue : this.lookUpUIElementById.get(dataFromDb[i].elementId).defaultSelectedOption;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    value.memoTextOriginal = null;
                                    if (validationOnly) {
                                        customElementData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    } else {
                                        if (isFromOtherModule) {
                                            let params = {
                                                "businessUnit": this.userData.businessUnit,
                                                "moduleType":   moduleName,
                                                "rStatus":      'A',
                                                "mtsn":         dataFromDb[i].textMtsn
                                            };
                                            this.riMaintenanceService.getMemoText(params).subscribe(data => {
                                                customElementData[dataFromDb[i].elementId] = data.text;
                                            });
                                        } else {
                                            let params = {
                                                "businessUnit": this.userData.businessUnit,
                                                "moduleType":   "RI",
                                                "rStatus":      'A',
                                                "mtsn":         dataFromDb[i].textMtsn
                                            };
                                            this.riMaintenanceService.getMemoText(params).subscribe(data => {
                                                customElementData[dataFromDb[i].elementId] = data.text;
                                            });
                                        }
                                        if (value.textMtsn !== undefined) {
                                            value.textMtsn = dataFromDb[i].textMtsn;
                                        }
                                    }
                                } else {
                                    customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue || dataFromDb[i].elementValue || "";
                                    value.memoTextOriginal = null;
                                }
                                // Handle attachments if present
                                if (dataFromDb[i].attachmentGrp && value.attachmentSettings) {
                                    if ( !validationOnly ) {
                                        if (isFromOtherModule) {
                                            this.copyAttachmentFromSourceModuleToDestModule(moduleName as AttachmentModuleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                                "NC", this.userData.businessUnit).then(data => {
                                                value.attachmentSettings.attachmentGrp = data;
                                            });
                                        } else {
                                            value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                        }
                                    }
                                } else if(value.attachmentSettings) {
                                    value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                                                }
                                break;
                            case 'number':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue || dataFromDb[i].elementValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimepicker':
                            case 'datetimewithstamp':
                                let dateValue = dataFromDb[i].dateValue || dataFromDb[i].elementValue;
                                if (dateValue) {
                                    // Use frmtDateToDate if available, otherwise new Date
                                    customElementData[dataFromDb[i].elementId] = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
                                } else {
                                    customElementData[dataFromDb[i].elementId] = null;
                                }
                                break;
                            case 'timeControlled':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime || dataFromDb[i].elementValue;
                                if (dataFromDb[i].startTime) {
                                    customElementData[dataFromDb[i].elementId + 'ev2'] = typeof dataFromDb[i].startTime === 'string' ? new Date(dataFromDb[i].startTime) : dataFromDb[i].startTime;
                                }
                                if (dataFromDb[i].endTime) {
                                    customElementData[dataFromDb[i].elementId + 'ev3'] = typeof dataFromDb[i].endTime === 'string' ? new Date(dataFromDb[i].endTime) : dataFromDb[i].endTime;
                                }
                                break;
                            default:
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue || dataFromDb[i].elementValue;
                                break;
                        }
                    } else if(typeof value.elementId == "number" && customElementData[value.elementId] && !dataFromDb.find(item => item.elementId === value.elementId)) {
                        customElementData[value.elementId] = null;
                        if(value.attachmentSettings) {
                            value.attachmentSettings.attachmentGrp = 0;
                        }
                        if(value.elementType == "radiogroup") {
                            customElementData[ value.elementId ] = this.lookUpUIElementById.get(value.elementId).defaultSelectedOption;
                        }
                    }
                }
            }
        }
        return customElementData;
    }

    createCustomElemenetDataDto(): NcCustomElementDataDTO[] {
        let customElementDataDTO: NcCustomElementDataDTO[] = [];
        if (this.domain.customElementData && this.lookUpUIElementById) {
            // Handle time controlled elements (ev2, ev3)
            for (let key in this.domain.customElementData) {
                if (key.includes('ev2') && !this.domain.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.domain.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.domain.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.domain.customElementData[newKey] = "";
                }
            }

            // Create DTOs for main elements
            for (let key in this.domain.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let elementId: number = parseInt(key);
                    let uiElement = this.lookUpUIElementById.get(elementId);

                    if (uiElement && uiElement.isCustomElement) {
                        let data: NcCustomElementDataDTO = {
                            elementId: elementId,
                            guiElementsFk: uiElement.guiElementsPk || null,
                            carryForwardData: uiElement.carryForwardData === "T" ? true : false
                        };

                        // Set values based on element type
                        switch (uiElement.elementType) {
                            case 'input':
                            case 'dropdown':
                            case 'radiogroup':
                            case 'receiverInterface':
                                data.textValue = this.domain.customElementData[key] || "";
                                break;
                            case 'checkbox':
                                data.textValue = (this.domain.customElementData[key] == "T" || this.domain.customElementData[key] === true) ? "T" : "F";
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                data.memoText = this.domain.customElementData[key] || "";
                                if (uiElement.attachmentSettings && uiElement.attachmentSettings.attachmentGrp) {
                                    data.attachmentGrp = uiElement.attachmentSettings.attachmentGrp;
                                }
                                if (data.memoText != uiElement.memoTextOriginal) {
                                    data.isMemoTextChanged = true;
                                }
                                break;
                            case 'number':
                                data.numberValue = Number(this.domain.customElementData[key]) || 0;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                            case 'datetimepicker':
                                data.dateValue = this.domain.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm(this.domain.customElementData[key], true) : null;
                                break;
                            case 'timeControlled':
                                data.elapsedTime = Number(this.domain.customElementData[key]) || null;
                                break;
                            default:
                                data.textValue = this.domain.customElementData[key] || "";
                                break;
                        }

                        customElementDataDTO.push(data);
                    }
                }
            }
        }
        return customElementDataDTO;
    }

    handleFlowableCustomElementFromItemMaster(partNumber) {
        let params = {
            "partNumber":                  partNumber,
            "businessUnit":                this.userData.businessUnit,
            "fetchFlowableCustomElements": true
        };
        this.riMaintenanceService.getItemMaster(params).subscribe(data => {
            if (data.message) {
               this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.itemMaster && data.flowableCustomElements && data.flowableCustomElements.length > 0) {
                this.flowItemMasterCustomDataToRiRec(data.flowableCustomElements);
            }
        });
    }

    flowItemMasterCustomDataToRiRec(flowableCustomElementsData) {
        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, false, "G", true);
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    setElementState(element, isLocked) {
        this.lookUpUIElementById[element].isReadOnly = isLocked == 'T' ? true : false;
    }

    enableDisableFields() {
        //The RI Maintenance screen fields should not be disabled.
        //This is used for supervisor override and correction.
        /*
         console.log(this.domain.riSetup);
        this.setElementState('siteCode', this.domain.riSetup.lockSiteCode);
        this.setElementState('poNumber', this.domain.riSetup.lockPoFld);
        this.setElementState('lineNumber', this.domain.riSetup.lockPoLineFld);
        this.setElementState('wdsProject', this.domain.riSetup.lockProjectFld);
        this.setElementState('contract', this.domain.riSetup.lockContractFld);
        */

        //TWJ-5875 -- inspection required needs to be set to read only on status C
        this.lookUpUIElementById.get("supplier").isReadOnly = this.domain.isFieldsReadOnly || this.supplierFieldReadOnly;
        this.lookUpUIElementById.get("siteCode").isReadOnly = this.domain.isFieldsReadOnly || this.supplierFieldReadOnly;
        this.lookUpUIElementById.get('inspRequired').isReadOnly = this.domain.isFieldsReadOnly || this.domain.modifiedRiIdentRec.riRecord.inspStatus == "C";
        this.lookUpUIElementById.get('receiptNumber').isReadOnly = this.domain.isFieldsReadOnly || this.domain.modifiedRiIdentRec.riRecord.hostMrpType !== "TIPQA";
    }

    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.RIDrawerView, this.criticalView, this.revisionView ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.RIDrawerView, this.criticalView, this.revisionView ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateRiSetup);
    }

    setTypeCodes() {
        let self = this;
        self.lookUpUIElementById.get("siteCode").isLocked = self.domain.riSetup.lockSiteCode == 'T' ? true : false;
        self.lookUpUIElementById.get("poNumber").isLocked = self.domain.riSetup.lockPoFld == 'T' ? true : false;
        self.lookUpUIElementById.get("lineNumber").isLocked = self.domain.riSetup.lockPoLineFld == 'T' ? true : false;
        self.lookUpUIElementById.get("wdsProject").isLocked = self.domain.riSetup.lockProjectFld == 'T' ? true : false;
        self.lookUpUIElementById.get("contract").isLocked = self.domain.riSetup.lockContractFld == 'T' ? true : false;
        self.lookUpUIElementById.get("partCriticalityCode").isLocked = self.domain.riSetup.lockPartCritCodeFld == 'T' ? true : false;
        self.lookUpUIElementById.get("partGroup").isLocked = self.domain.riSetup.lockPartGroupFld == 'T' ? true : false;

        self.lookUpUIElementById.get("supplier").validationType = self.domain.riSetup.supplierValidate;
        self.lookUpUIElementById.get("poNumber").validationType = self.domain.riSetup.poNumberValidate;
        self.lookUpUIElementById.get("commRefNum").validationType = self.domain.riSetup.commCodeValidate;
        self.lookUpUIElementById.get("wdsProject").validationType = self.domain.riSetup.projectValidate;
        self.lookUpUIElementById.get("contract").validationType = self.domain.riSetup.contractValidate;
        self.lookUpUIElementById.get("partGroup").validationType = self.domain.riSetup.partGroupValidate;
        self.lookUpUIElementById.get("hostOrderNumber").validationType = self.domain.riSetup.hostOrderNumValidate;
        self.lookUpUIElementById.get("factoryCode").validationType = self.domain.riSetup.factoryValidate;
        self.lookUpUIElementById.get("programCode").validationType = self.domain.riSetup.programValidate;
        self.lookUpUIElementById.get("location").validationType = self.domain.riSetup.locationValidate;
        self.lookUpUIElementById.get("warehouse").validationType = self.domain.riSetup.warehouseValidate;
        self.lookUpUIElementById.get("supplierPartNumbe").validationType = self.domain.riSetup.supplierPartNumValidate;
        self.lookUpUIElementById.get("manufacture").validationType = self.domain.riSetup.manufactrValidate;
        self.lookUpUIElementById.get("salesOrderNumber").validationType = self.domain.riSetup.salesOrdNumValidate;
        self.lookUpUIElementById.get("salesOrderLineNumber").validationType = self.domain.riSetup.salesOrdLineNumValidate;
        self.lookUpUIElementById.get("mfgProcessRef").validationType = self.domain.riSetup.manProcessRefValidate;
        self.lookUpUIElementById.get("mfgPartNumber").validationType = self.domain.riSetup.manPartNumValidate;
        self.lookUpUIElementById.get("partFamily").validationType = self.domain.riSetup.partFamilyValidate;
        self.lookUpUIElementById.get("partCriticalityCode").validationType = self.domain.riSetup.partCritCodeValidate;
    }

    updateRiSetup(scope) {
        let self = scope;
        if (!self.isFromRiUIConfig || !self.riParametersDomain.recordIsEdited) {
            self.setTypeCodes();
            return;
        }
        self.domain.riSetup.lockSiteCode = self.lookUpUIElementById.siteCode.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPoFld = self.lookUpUIElementById.poNumber.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPoLineFld = self.lookUpUIElementById.lineNumber.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockProjectFld = self.lookUpUIElementById.wdsProject.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockContractFld = self.lookUpUIElementById.contract.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPartCritCodeFld = self.lookUpUIElementById.partCriticalityCode.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPartGroupFld = self.lookUpUIElementById.partGroup.isLocked ? 'T' : 'F';

        self.domain.riSetup.supplierValidate = self.lookUpUIElementById.supplier.validationType;
        self.domain.riSetup.poNumberValidate = self.lookUpUIElementById.poNumber.validationType;
        self.domain.riSetup.commCodeValidate = self.lookUpUIElementById.commRefNum.validationType;
        self.domain.riSetup.projectValidate = self.lookUpUIElementById.wdsProject.validationType;
        self.domain.riSetup.contractValidate = self.lookUpUIElementById.contract.validationType;
        self.domain.riSetup.partGroupValidate = self.lookUpUIElementById.partGroup.validationType;
        self.domain.riSetup.hostOrderNumValidate = self.lookUpUIElementById.hostOrderNumber.validationType;
        self.domain.riSetup.factoryValidate = self.lookUpUIElementById.factoryCode.validationType;
        self.domain.riSetup.programValidate = self.lookUpUIElementById.programCode.validationType;
        self.domain.riSetup.locationValidate = self.lookUpUIElementById.location.validationType;
        self.domain.riSetup.warehouseValidate = self.lookUpUIElementById.warehouse.validationType;
        self.domain.riSetup.supplierPartNumValidate = self.lookUpUIElementById.supplierPartNumber.validationType;
        self.domain.riSetup.manufactrValidate = self.lookUpUIElementById.manufacturer.validationType;
        self.domain.riSetup.salesOrdNumValidate = self.lookUpUIElementById.salesOrderNumber.validationType;
        self.domain.riSetup.salesOrdLineNumValidate = self.lookUpUIElementById.salesOrderLineNumber.validationType;
        self.domain.riSetup.manProcessRefValidate = self.lookUpUIElementById.mfgProcessRef.validationType;
        self.domain.riSetup.manPartNumValidate = self.lookUpUIElementById.mfgPartNumber.validationType;
        self.domain.riSetup.partFamilyValidate = self.lookUpUIElementById.partFamily.validationType;
        self.domain.riSetup.partCritCodeValidate = self.lookUpUIElementById.partCriticalityCode.validationType;
    }

    loadLayout(shouldLoadCustomElements: boolean) {
        if (shouldLoadCustomElements && this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
            this.domain.modifiedRiIdentRec.riRecord.siteCodeList = this.getSiteCode(this.domain.modifiedRiIdentRec.riRecord.supplier);
        }
        let self = this;
        this.getDefaultUIConfig();

        return new Promise((resolve, reject) => {
            if(shouldLoadCustomElements) {
                this.loadCustomElements(this.domain.isFieldsReadOnly).then(() => {
                    if (self.isFromRiUIConfig && self.riParametersDomain.identificationUILayoutChanged) {
                        let uiLayoutObj = JSON.parse(self.riParametersDomain.identificationUILayout);
                        self.processUILayoutString(uiLayoutObj);
                        resolve("");
                    } else {
                        let params = {
                            "loginId":      this.userData.loginId,
                            "screenName":   "receivingInspectionIdentification",
                            "typeCode":     'RI',
                            "typeRev":      this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
                            "businessUnit": this.userData.businessUnit
                        };
                        super.loadUILayout(params).then(result => {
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
                            resolve(result);
                        }).catch(error => {
                            reject(error);
                        });
                    }
                }).catch(error => {
                    reject(error);
                });
            } else {
                resolve('');
            }
        });
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.RIDrawerView, uiLayoutObj.revisionView, uiLayoutObj.criticalView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.RIDrawerView, this.revisionView, this.criticalView ]);
        if (uiLayoutObj.RIDrawerView) {
            this.RIDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.RIDrawerView, this.RIDrawerView, allSavedElements, allDefaultElements);
        }
        if (uiLayoutObj.revisionView) {
            this.revisionView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.revisionView, this.revisionView, allSavedElements, allDefaultElements);
        }
        if (uiLayoutObj.criticalView) {
            this.criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
        }
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsRIDrawer = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.RIDrawerView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRIIdentification(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsCriticalView = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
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
                    self.updateRIIdentification(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsRevisionView = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.revisionView.map(function (i) {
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
                    self.updateRIIdentification(self);
                }
                this.updating = false;
            }
        };
        if (this.userData.isWebAdmin == false || !this.isFromRiUIConfig || !this.riParametersDomain.recordIsEdited) {
            this.sortableOptionsRIDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsRevisionView = {
                "disabled": true,
            };
        }
    }

    updateRIIdentification(self) {
        console.log('updateRiIdentifciation');
        let RIDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.RIDrawerView, true);
        let revisionView = uiLayoutUtils.getViewWithoutDataSources(this.revisionView, true);
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView, true);

        let uiLayout = {
            "RIDrawerView": RIDrawerView,
            "revisionView": revisionView,
            "criticalView": criticalView,
        };
        let uiLayoutString = JSON.stringify(uiLayout);
        self.riParametersDomain.identificationUILayout = uiLayoutString;
        self.riParametersDomain.identificationUILayoutChanged = true;
    }

    getDefaultUIConfig() {
        this.RIDrawerView = [];
        this.revisionView = [
            {
                "id":                      "whoModified",
                "elementType":             "input",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "whoModified",
                "ngChangeEvent":       this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent": this.whoModifiedDrillDownOpen.bind(this),
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "revision",
                "elementType":             "input",
                "displayLabelID":          "REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "revision",
                "ngChangeEvent":       this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISION"
            },
            {
                "id":                      "dateModified",
                "elementType":             "input",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "dateModified",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
        ];
        this.criticalView = [
            {
                "id":                      "receiverNum",
                "elementType":             "input",
                "displayLabelID":          "RECEIVER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              !this.domain.recordNew ? true : (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspOrigin === "R") ? false : true,
                "isRequired":              true,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               50,
                "bindValue":               "receiverNum",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECEIVER_NUMBER"
            },
            {
                "id":                      "risn",
                "elementType":             "input",
                "displayLabelID":          "SEQUENCE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "risn",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"
            },
            {
                "id":                      "inspPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               1,
                "bindValue":               "inspPriority",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY"
            },
            {
                "id":                      "enterpriseIdentifier",
                "elementType":             "input",
                "displayLabelID":          "ENTERPRISE_IDENTIFIER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               10,
                "bindValue":               "enterpriseIdentifier",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ENTERPRISE_IDENTIFIER"
            },

            {
                "id":                      "partNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              true,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               50,
                "bindValue":               "partNumber",
                "ngChangeEvent":           this.handlePartNumberUpdate.bind(this),
                "ngBlurEvent":             this.loadPartNumberDetails.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent": this.partNumberDrillDownOpen.bind(this),
                "ngClickEvent":        this.openPartFind.bind(this),
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                      "partDesc",
                "elementType":             "input",
                "displayLabelID":          "PART_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "partDesc",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "partRevision",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.allowModPartRev == 'F',
                "isRequired":              false,
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['partRevision'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               20,
                "bindValue":               "partRevision",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "partIsOnHold",
                "elementType":             "uicheckbox",
                "displayLabelID":          "ON_HOLD",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "partIsOnHold",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ON_HOLD_CHKBX"
            },
            {
                "id":                      "partCriticalityCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_CRITICALITY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.isRequiredFieldBasedOnValidationTypeAndAppliesToSI('partCritCodeValidate', 'appliesToSiPartCritCode'),
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['partCriticalityCode'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               15,
                "bindValue":               "partCriticalityCode",
                "ngChangeEvent":       this.handlePartCriticalityCodeUpdate.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "ngClickEvent":        this.openPartCriticalityFindForm.bind(this),
                "helpdoc_key":             "PART_CRITICALITY"
            },
            {
                "id":                      "supplier",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              true, // this.domain.riSetup.supplierValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['supplier'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               30,
                "bindValue":               "supplier",
                "ngChangeEvent":       this.supplierEditUpdated.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "ngClickEvent":        this.openRiSupplierFindForm.bind(this),
                "drilldownClickEvent": this.supplierDrillDownOpen.bind(this),
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "vname",
                "elementType":             "input",
                "displayLabelID":          "SUPPLIER_NAME",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec,
                "maxlength":               80,
                "bindValue":               "vname",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NAME"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockSiteCode == 'T',
                "isRequired":              false, // this.domain.riSetup.supplierValidate == 'V' && this.userData.businessUnitObj.activateSupplierBySiteCode == 'T',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['siteCode'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               15,
                "bindValue":               "siteCode",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "dropdownselection":       'siteCodeList',
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "unitOfMeasure",
                "elementType":             "input",
                "displayLabelID":          "UNIT_OF_MEASURE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               4,
                "bindValue":               "unitOfMeasure",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "UNIT_OF_MEASURE"
            },

            {
                "id":                      "poNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockPoFld == 'T',
                "isRequired":              this.domain.riSetup.poNumberValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['poNumber'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               20,
                "bindValue":               "poNumber",
                "ngClickEvent":        this.insertPoNumber.bind(this),
                "ngChangeEvent":      this.valueChanged.bind(this),
                "ngBlurEvent":         this.getPoData.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "lineNumber",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockPoLineFld == 'T',
                "isRequired":              false, // this.domain.riSetup.poNumberValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               10,
                "bindValue":               "lineNumber",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "ngBlurEvent":         this.getPoData.bind(this),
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
                "displayLabelID":          "RELEASE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockPoFld == 'T',
                "isRequired":              false, // this.domain.riSetup.poNumberValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               10,
                "bindValue":               "releaseNum",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "ngBlurEvent":         this.getPoData.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "receiptLine",
                "elementType":             "number",
                "displayLabelID":          "RECEIPT_LINE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "integerLen":              10,
                "floatLen":                0,
                "bindValue":               "receiptLine",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECEIPT_LINE"
            },
            {
                "id":                      "receiptNumber",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "RECEIPT_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "ngChangeEvent":           this.valueChanged.bind(this),
                "bindValue":               "receiptNum",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECEIPT_NUMBER"
            },
            {
                "id":                      "lotQty",
                "elementType":             "number",
                "displayLabelID":          "LOT_QUANTITY",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              true,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "lotQty",
                "ngChangeEvent":       this.lotQtyChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_QUANTITY"
            },
            {
                "id":                      "partCriticalityDesc",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "partCriticalityDesc",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"
            },

            {
                "id":                      "workOrder",
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_ORDER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               50,
                "bindValue":               "workOrder",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "ngClickEvent":        this.openWorkOrderFindForm.bind(this),
                "helpdoc_key":             "WORK_ORDER"
            },

            {
                "id":                      "qtyOpen",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_OPEN",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyOpen",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_OPEN_GLOBAL"
            },
            {
                "id":                      "qtyAccepted",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_ACCEPTED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyAccepted",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_ACCEPTED"
            },
            {
                "id":                      "qtyRejected",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_RTV",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyRejected",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_RTV"
            },
            {
                "id":                      "qtyMrb",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_NCR",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyMrb",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_NCR"
            },
            {
                "id":                      "qtyScrap",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_SCRAPPED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyScrap",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_SCRAPPED"
            },
            {
                "id":                      "qtyDestroyed",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_DESTROYED_IN_TEST",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyDestroyed",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_DESTROYED"
            },
            {
                "id":                      "qtyStocked",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_STOCKED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyStocked",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_STOCKED"
            },
            {
                "id":                      "srcFullyReceived",
                "elementType":             "checkbox",
                "displayLabelID":          "TOTAL_RECEIPT_QUANTITY_HAS_BEEN_RECEIVED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord ? this.domain.modifiedRiIdentRec.riRecord.inspOrigin !== 'S' : true),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "srcFullyReceived",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TOTAL_RECEIPT_QTY"
            },
            {
                "id":                      "srcRmainQtyAcpt",
                "elementType":             "number",
                "displayLabelID":          "REMAINING_QUANTITY_ACCEPTED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "srcRmainQtyAcpt",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_ACCEPTED"
            },
            {
                "id":                      "stepOrder",
                "elementType":             "input",
                "displayLabelID":          "OPERATION_STEP_ORDER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "stepOrder",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "OPERATION_STEP_ORDER"
            },
            {
                "id":                      "stepOrderDesc",
                "elementType":             "input",
                "displayLabelID":          "STEP_ORDER_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "stepOrderDesc",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"
            },
            {
                "id":                      "commRefNum",
                "elementType":             "searchableinput",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               81,
                "bindValue":               "commRefNum",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEvent": this.commRefNumDrillDownOpen.bind(this),
                "ngClickEvent":        this.openCommodityFindForm.bind(this),
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "wdsProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockProjectFld == 'T',
                "isRequired":              this.domain.riSetup.projectValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['wdsProject'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               50,
                "bindValue":               "wdsProject",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "ngBlurEvent":         this.getProjectData.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openProjectFindForm.bind(this),
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "wdsProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "wdsProjectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
            {
                "id":                      "autoReceiver",
                "elementType":             "uicheckbox",
                "displayLabelID":          "AUTOMATED_RECEIVER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "autoReceiver",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "AUTOMATED_RECEIVER"
            },
            {
                "id":                      "reinspect",
                "elementType":             "uicheckbox",
                "displayLabelID":          "REINSPECTION",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "reinspect",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REINSPECTION_CB"
            },
            {
                "id":                      "contract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockContractFld == 'T',
                "isRequired":              this.domain.riSetup.contractValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['contract'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               130,
                "bindValue":               "contract",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openContractFindForm.bind(this),
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "dateRec",
                "elementType":             "date",
                "displayLabelID":          "DATE_RECEIVED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly ? true : (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspOrigin === "R") ? false : true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "dateRec",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_RECEIVED"
            },
            // {
            //     "id": "dueDate",
            //     "elementType": "date",
            //     "displayLabelID": "DATE_MRP_NEEDED",
            //     "isVisible": true,
            //     "isReadOnly": true,
            //     "isRequired": false,
            //     "drawRedBorder": false,
            //     "dataSource": this.domain.modifiedRiIdentRec.riRecord,
            //     "maxlength": 255,
            //     "bindValue": "dueDate",
            //     "ngChangeEvent":this.valueChanged.bind(this),
            //     "isLockIconVisible": false,
            //     "isRequiredIconVisible": false,
            //     "isLookupIconVisible": false,
            //     "isNullIconVisible": false,
            //     "isValidationIconVisible": false
            // },
            {
                "id":                      "inspOrigin",
                "elementType":             "input",
                "displayLabelID":          "INSPECTION_ORIGIN",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "inspOrigin",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_ORIGIN"
            },
            {
                "id":                      "inspStatus",
                "elementType":             "input",
                "displayLabelID":          "INSPECTION_STATUS",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "inspStatus",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_STATUS"
            },
            {
                "id":                      "fromHost",
                "elementType":             "checkbox",
                "displayLabelID":          "FROM_HOST",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "fromHost",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "FROM_HOST"
            },
            {
                "id":                      "inspBy",
                "elementType":             "input",
                "displayLabelID":          "INSPECTED_BY",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               8,
                "bindValue":               "inspBy",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTED_BY"
            },
            {
                "id":                      "country",
                "elementType":             "input",
                "displayLabelID":          "COUNTRY",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               3,
                "bindValue":               "country",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COUNTRY"
            },
            {
                "id":                      "countryOfMelt",
                "elementType":             "input",
                "displayLabelID":          "COUNTRY_OF_MELT",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               3,
                "bindValue":               "countryOfMelt",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COUNTRY_OF_MELT"
            },
            {
                "id":                      "iitype",
                "elementType":             "input",
                "displayLabelID":          "INSPECTION_TYPE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               1,
                "bindValue":               "iitype",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_TYPE"
            },
            // {
            //     "id": "dateInsp",
            //     "elementType": "date",
            //     "displayLabelID": "DATE_INSPECTION_STARTED",
            //     "isVisible": true,
            //     "isReadOnly": this.domain.isFieldsReadOnly, // || this.domain.riSetup.alwDtEntOnLot == 'F',
            //     "isRequired": false,
            //     "drawRedBorder": false,
            //     "dataSource": this.domain.modifiedRiIdentRec.riRecord,
            //     "maxlength": 255,
            //     "bindValue": "dateInsp",
            //     "ngChangeEvent":this.valueChanged.bind(this),
            //     "isLockIconVisible": false,
            //     "isRequiredIconVisible": false,
            //     "isLookupIconVisible": false,
            //     "isNullIconVisible": false,
            //     "isValidationIconVisible": false
            // },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               8,
                "bindValue":               "startedBy",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent": this.startedByDrillDownOpen.bind(this),
                "helpdoc_key":             "STARTED_BY"
            },
            // {
            //     "id": "dateSourceInspDue",
            //     "elementType": "date",
            //     "displayLabelID": "DATE_SOURCE_INSERTED",
            //     "isVisible": true,
            //     "isReadOnly": true,
            //     "isRequired": false,
            //     "drawRedBorder": false,
            //     "dataSource": this.domain.modifiedRiIdentRec.riRecord,
            //     "maxlength": 255,
            //     "bindValue": "dateSourceInspDue",
            //     "ngChangeEvent":this.valueChanged.bind(this),
            //     "isLockIconVisible": false,
            //     "isRequiredIconVisible": false,
            //     "isLookupIconVisible": false,
            //     "isNullIconVisible": false,
            //     "isValidationIconVisible": false
            // },
            {
                "id":                      "srcsn",
                "elementType":             "number",
                "displayLabelID":          "SOURCE_INSPECTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "integerLen":              10,
                "floatLen":                0,
                "bindValue":               "srcsn",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SOURCE_INSPECTION"
            },
            {
                "id":                      "hostOrganization",
                "elementType":             "input",
                "displayLabelID":          "HOST_ORGANIZATION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               10,
                "bindValue":               "hostOrganization",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "HOST_ORGANIZATION"
            },
            {
                "id":                      "partGroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_GROUP",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.isRequiredFieldBasedOnValidationTypeAndAppliesToSI('partGroupValidate', 'appliesToSiPartGroup'),
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['partGroup'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               20,
                "bindValue":               "partGroup",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openPartGroupFindForm.bind(this),
                "helpdoc_key":             "PART_GROUP"
            },
            {
                "id":                      "hostOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "HOST_ORDER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.hostOrderNumValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               50,
                "bindValue":               "hostOrderNumber",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "HOST_ORDER_NUMBER"
            },
            {
                "id":                      "currentOperation",
                "elementType":             "input",
                "displayLabelID":          "CURRENT_OPERATION",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               20,
                "bindValue":               "currentOperation",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CURRENT_OPERATION"
            },
            {
                "id":                      "currentOperDesc",
                "elementType":             "input",
                "displayLabelID":          "CURRENT_OPERATION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               30,
                "bindValue":               "currentOperDesc",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"
            },
            {
                "id":                      "factoryCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false, // this.domain.riSetup.factoryValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['factoryCode'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               10,
                "bindValue":               "factoryCode",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openFactoryFindForm.bind(this),
                "ngBlurEvent":             this.locationCodeOrFactoryCodeChanged.bind(this),
                "helpdoc_key":             "FACTORY_CODE"
            },
            {
                "id":                      "programCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false, // this.domain.riSetup.programValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['programCode'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               20,
                "bindValue":               "programCode",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openProgramFindForm.bind(this),
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "location",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false, // this.domain.riSetup.locationValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['location'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               60,
                "bindValue":               "location",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "ngBlurEvent":             this.locationCodeOrFactoryCodeChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openLocationFindForm.bind(this),
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "partBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               12,
                "bindValue":               "partBuyer",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent": this.partBuyerDrillDownOpen.bind(this),
                "helpdoc_key":             "BUYER"
            },
            {
                "id":                      "warehouse",
                "elementType":             "searchableinput",
                "displayLabelID":          "WAREHOUSE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.warehouseValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['warehouse'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               8,
                "bindValue":               "warehouse",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openWarehouseFindForm.bind(this),
                "helpdoc_key":             "WAREHOUSE"
            },
            {
                "id":                      "issuingAgencyCode",
                "elementType":             "input",
                "displayLabelID":          "ISSUING_AGENCY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               3,
                "bindValue":               "issuingAgencyCode",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ISSUING_AGENCY_CODE"
            },
            {
                "id":                      "dateCreated",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "dateCreated",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "timeSpent",
                "elementType":             "number",
                "displayLabelID":          "TIME_SPENT",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "integerLen":              10,
                "floatLen":                0,
                "bindValue":               "timeSpent",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TIME_SPENT"
            },
            {
                "id":                      "contractHeader",
                "elementType":             "input",
                "displayLabelID":          "PO_CONTRACT_HEADER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "contractHeader",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CONTRACT_HEADER"
            },
            {
                "id":                      "contractLineItem",
                "elementType":             "input",
                "displayLabelID":          "PO_CONTRACT_LINE_ITEM",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "contractLineItem",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CONTRACT_LINE_NUMBER"
            },
            {
                "id":                      "drawingNumber",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               30,
                "bindValue":               "drawingNumber",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_NUMBER"
            },
            {
                "id":                      "drawingRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               10,
                "bindValue":               "drawingRev",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_REVISION"
            },
            {
                "id":                      "supplierPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.supplierPartNumValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               50,
                "bindValue":               "supplierPartNumber",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openSupPartFindForm.bind(this),
                "helpdoc_key":             "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                      "priorityRating",
                "elementType":             "input",
                "displayLabelID":          "PO_PRIORITY_RATING",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "priorityRating",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "manufacturer",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false, // this.domain.riSetup.manufactrValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['manufacturer'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               25,
                "bindValue":               "manufacturer",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "ngClickEvent":        this.openManufacturerFindForm.bind(this),
                "drilldownClickEvent": this.manufacturerDrillDownOpen.bind(this),
                "helpdoc_key":             "MANUFACTURER"
            },
            {
                "id":                      "salesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.salesOrdNumValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               20,
                "bindValue":               "salesOrderNumber",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "SALES_ORDER_NUMBER"
            },
            {
                "id":                      "salesOrderLineNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.salesOrdLineNumValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               10,
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "SALES_ORDER_LINE_ITEM"
            },
            {
                "id":                      "mfgProcessRef",
                "elementType":             "input",
                "displayLabelID":          "MANUFACTURER_PROCESS_REF",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.manProcessRefValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               32,
                "bindValue":               "mfgProcessRef",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "MANUFACTURING_PROCESS_REF"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.manPartNumValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               50,
                "bindValue":               "mfgPartNumber",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openMfgPartFindForm.bind(this),
                "helpdoc_key":             "MANUFACTURING_PART_NUMBER"
            },
            {
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "isReadOnly":              !!this.userData.restrictCustomer || this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               30,
                "bindValue":               "customerNumber",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "ngBlurEvent":             () => populateCustomerName(this.domain.modifiedRiIdentRec.riRecord, this.angularDataService),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent": this.customerNumberDrillDownOpen.bind(this),
                "ngClickEvent":        this.openCustomerFindForm.bind(this),
                "helpdoc_key":             "CUSTOMER_NUM"
            },
            {
                "id":                      "customerName",
                "elementType":             "mixedcasesearchableinputnouserentry",
                "displayLabelID":          "CUSTOMER_NAME",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               80,
                "bindValue":               "customerName",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.customerNumberDrillDownOpen.bind(this),
                "ngClickEvent":            this.openCustomerFindForm.bind(this),
                "helpdoc_key":             "CUSTOMER_NAME"
            },
            {
                "id":                      "whoResp",
                "elementType":             "searchableinput",
                "displayLabelID":          "ASSIGNED_TO",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly ? true : (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspOrigin === "R") ? true : false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               8,
                "bindValue":               "whoResp",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openLoginIdForm.bind(this),
                "helpdoc_key":             'ASSIGNED_TO'
            },
            {
                "id":                      "partFamily",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_FAMILY",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.partFamilyValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['partFamily'],
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               50,
                "bindValue":               "partFamily",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":        this.openPartFamilyFindForm.bind(this),
                "helpdoc_key":             "PART_FAMILY"
            },
            {
                "id":                      "riComment",
                "elementType":             "textarea",
                "displayLabelID":          "RI_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.forceRiMaintCmnts == "T",
                "drawRedBorder":           false,
                "maxlength":               255,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "riComment",
                "ngChangeEvent":      this.valueChanged.bind(this),
                "zoomMemoEvent":       this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "inspRequired",
                "elementType":             "uicheckbox",
                "displayLabelID":          "INSPECTION_REQUIRED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":          this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "inspRequired",
                "ngChangeEvent":       this.inspectionRequiredChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
            },
        ];
    }

    inspectionRequiredChanged() {
        if (this.domain.modifiedRiIdentRec.riRecord.inspStatus == 'S') {
            this.domain.modifiedRiIdentRec.riRecord.inspRequired = "F";
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('SETTING_INSPECTION_REQUIRED_PREVENT_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.valueChanged();
        }
    }

    supplierEditUpdated() {
        this.updateSiteCode();
        this.valueChanged();
    }

    lotQtyChanged () {
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.domain.modifiedRiIdentRec.riRecord.lotQty;
        this.valueChanged();
    }

    valueChanged() {
        this.domain.isIdentificationTabEdited = true;
        super.valueChanged();
    }

    updateSiteCode() {
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
            this.domain.modifiedRiIdentRec.riRecord.siteCodeList = [];
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.modifiedRiIdentRec.riRecord.supplier
            };
            this.riMaintenanceIdentificationService.getSupplierName(params).subscribe(data => {
                this.domain.modifiedRiIdentRec.riRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.domain.modifiedRiIdentRec.riRecord.siteCodeList.length === 1) {
                    this.domain.modifiedRiIdentRec.riRecord.siteCode = this.domain.modifiedRiIdentRec.riRecord.siteCodeList[0];
                } else if (this.domain.modifiedRiIdentRec.riRecord.siteCodeList && this.domain.modifiedRiIdentRec.riRecord.siteCode && this.domain.modifiedRiIdentRec.riRecord.siteCodeList.indexOf(this.domain.modifiedRiIdentRec.riRecord.siteCode) < 0) {
                    this.domain.modifiedRiIdentRec.riRecord.siteCode = "";
                }
                this.domain.modifiedRiIdentRec.vname = data.supplierName;
                this.domain.modifiedRiIdentRec.riRecord.siteCodeList.sort();
            });
        }
    }

    openRiSupplierFindForm() {
        this.findFormLoaded.supplier = true;

            if (!this.domain.isFieldsReadOnly) {

               this.supplierFindForm.loadComponent()
                .then(element => {
                    element.showFindForm(this);
                })
        }
     }

    supplierFindFormGridClickOK(supplierRowData) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        if (supplierRowData && supplierRowData[0].supplierNumber) {
            this.domain.modifiedRiIdentRec.riRecord.supplier = supplierRowData[0].supplierNumber;
            this.domain.modifiedRiIdentRec.vname = supplierRowData[0].vName;
            this.domain.modifiedRiIdentRec.riRecord.siteCode = supplierRowData[0].siteCode;
            this.updateSiteCode();
            this.valueChanged();
        }
    }

    handlePartNumberUpdate () {
        this.valueChanged();
    }

    loadPartNumberDetails() {
        if (!isNullOrEmpty(this.domain.modifiedRiIdentRec.riRecord.partNumber)) {
            let params = {
                "partNumber":   this.domain.modifiedRiIdentRec.riRecord.partNumber,
                "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit
            };
            this.riMaintenanceIdentificationService.getItemMaster(params, true).subscribe(data => {
                if (!data.message && data.itemMaster) {
                    this.domain.modifiedRiIdentRec.partDesc = data.itemMaster.partDesc;
                    this.updateDataFromPartNumber(data.itemMaster);
                    this.populatePartCritCodeFromAssociatedItemMaster(data.itemMaster.partCriticalityCode);
                    // Flow over custom element data from item master
                    if(this.loadedPartNumber != this.domain.modifiedRiIdentRec.riRecord.partNumber) {
                            this.handleFlowableCustomElementFromItemMaster(this.domain.modifiedRiIdentRec.riRecord.partNumber);
                    }
                } else {
                    this.domain.modifiedRiIdentRec.partDesc = null;
                    this.domain.modifiedRiIdentRec.riRecord.partGroup = null;
                    this.updateDataFromPartNumber({});
                    this.populatePartCritCodeFromAssociatedItemMaster(null);
                }
                this.loadedPartNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
            });
        } else {
            this.domain.modifiedRiIdentRec.partDesc = null;
            this.domain.modifiedRiIdentRec.riRecord.partGroup = null;
            this.updateDataFromPartNumber({})
            this.populatePartCritCodeFromAssociatedItemMaster(null);

            // Clear custom element data when part number is invalid/empty
            this.clearCustomDataElementValues(this.lookUpUIElementById);
            this.loadedPartNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
        }
    }

    handlePartCriticalityCodeUpdate () {
        this.valueChanged();
        if (this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode) {
            let params = {
                "partCriticalityCode": this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode,
                "description":         null,
                "businessUnit":        this.domain.modifiedRiIdentRec.riRecord.businessUnit
            };
            this.tipSharedService.angularDataService.findPartCriticality(params, true).subscribe(data => {
                if (!data.message && data.partCriticalityList && data.partCriticalityList.length > 0) {
                    this.domain.modifiedRiIdentRec.partCriticalityDesc = data.partCriticalityList[0].description;
                } else {
                    this.domain.modifiedRiIdentRec.partCriticalityDesc = null;
                }
            });
        } else {
            this.domain.modifiedRiIdentRec.partCriticalityDesc = null;
        }
    }

    populatePartCritCodeFromAssociatedItemMaster(partCriticalityCode) {
        this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode = partCriticalityCode;
        this.handlePartCriticalityCodeUpdate();
    }

    // find form section

    openPartFind () {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
           this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
        }, 0);
    }

    partNumberFindFormGridClickOK ( rowData ) {

        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].partNumber) {
            this.domain.modifiedRiIdentRec.riRecord.partNumber = rowData[0].partNumber;
            this.loadPartNumberDetails();
        }
    }

    openPartCriticalityFindForm() {
        this.findFormLoaded.partCriticality = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
           this.partCriticalityFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        })
        }, 0);
    }

    partCriticalityFindFormGridClickOK(rowData) {
        if (rowData && rowData[0].partCriticalityCode) {
            this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode = rowData[0].partCriticalityCode;
            this.domain.modifiedRiIdentRec.partCriticalityDesc = rowData[0].description;
            this.valueChanged();
        }
    }

    openProjectFindForm() {
        this.findFormLoaded.project = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.projectFindForm.loadComponent().then(element => {
                element.showFindForm(false);
            })
        }, 0);
    }
    projectFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].project) {
            this.domain.modifiedRiIdentRec.riRecord.wdsProject = rowData[0].project;
            this.domain.modifiedRiIdentRec.riRecord.wdsProjectDesc = rowData[0].projectDesc;
            this.domain.modifiedRiIdentRec.riRecord.contract = rowData[0].contract;
            this.domain.modifiedRiIdentRec.riRecord.priorityRating = rowData[0].priorityRating;
            this.valueChanged();
        }

    }

    getProjectData() {
        if (!isNullOrEmpty(this.domain.modifiedRiIdentRec.riRecord.wdsProject)) {
            let params = {
                "project":      this.domain.modifiedRiIdentRec.riRecord.wdsProject,
                "businessUnit": this.userData.businessUnit
            };
            this.riMaintenanceIdentificationService.getProjectList(params).subscribe(data => {
                if (data.data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.domain.modifiedRiIdentRec.riRecord.contract = projectList[0].contract;
                        }
                        this.domain.modifiedRiIdentRec.riRecord.priority = projectList[0].priorityRating;
                        this.domain.modifiedRiIdentRec.riRecord.wdsProjectDesc = projectList[0].projectDesc;
                    } else {
                        this.domain.modifiedRiIdentRec.riRecord.priority = '';
                        this.domain.modifiedRiIdentRec.riRecord.wdsProjectDesc = '';
                        this.domain.modifiedRiIdentRec.riRecord.contract = '';
                    }
                }
            });
        }
    }

    openContractFindForm() {
        this.findFormLoaded.contract = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
           this.contractFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
        }, 0);
    }
    contractFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].contract) {
            this.domain.modifiedRiIdentRec.riRecord.contract = rowData[0].contract;
            this.valueChanged();
        }

    }

    openFactoryFindForm() {
        this.findFormLoaded.factory = true;
        let useLocatioToFactoryRel: boolean = this.domain.riSetup.useLocationFactoryRel == 'T'
        this.factoryFindForm.loadComponent().then(element => {
            element.showFindForm("RI", false, useLocatioToFactoryRel ? this.domain.modifiedRiIdentRec.riRecord.location : null);
        });
    }

    factoryFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].factoryCode) {
            this.domain.modifiedRiIdentRec.riRecord.factoryCode = rowData[0].factoryCode;
            this.locationCodeOrFactoryCodeChanged();
        }

    }

    openProgramFindForm() {
        this.findFormLoaded.program = true;
        let params = {};
        let riRecord: RiRecord = lodash.get(this, 'domain.modifiedRiIdentRec.riRecord');

        if (!isNullOrEmpty(riRecord)) {
            params = {
                "useProjectToProgram": riRecord.wdsProject ? "T" : "F",
                "project":             riRecord.wdsProject ? riRecord.wdsProject : null
            };
        }
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.programFindForm.loadComponent().then(element => {
                element.showFindForm(params, false);
            })

        }, 0);
    }
    programFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].programCode) {
            this.domain.modifiedRiIdentRec.riRecord.programCode = rowData[0].programCode;
            this.valueChanged();
        }
    }

    openWarehouseFindForm() {
        this.findFormLoaded.warehouse = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.warehouseFindForm.loadComponent().then(element => {
                element.showFindForm();
            })
        }, 0);
    }
    warehouseFindFormGridClickOK(rowData) {
        if (rowData && rowData[0].warehouse) {
            this.domain.modifiedRiIdentRec.riRecord.warehouse = rowData[0].warehouse;
            this.valueChanged();
        }

    }

    openLoginIdForm() {
        this.findFormLoaded.loginId = true;
        setTimeout(() => {
            this.loginIdFindForm.loadComponent().then(element => {
                element.showFindForm();
            })
        }, 0);
    }
    loginIdFindFormGridClickOK(rows) {
        if (rows && rows.length > 0) {
            this.domain.modifiedRiIdentRec.riRecord.whoResp = rows[0].loginId;
            this.valueChanged();
        }

    }

    openLocationFindForm() {
        this.findFormLoaded.location = true;
        setTimeout(() => {
            this.locationFindForm.loadComponent().then(element => {
                element.showFindForm();
            })
        }, 0);
    }
    locationFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].locateCode) {
            this.domain.modifiedRiIdentRec.riRecord.location = rowData[0].locateCode;
            this.locationCodeOrFactoryCodeChanged();
        }

    }

    locationCodeOrFactoryCodeChanged(){
        let self = this;
        if(self.domain.riSetup?.useLocationFactoryRel=='T'){
            if(!isNullOrEmptyString(self.domain.modifiedRiIdentRec.riRecord.factoryCode) && !isNullOrEmptyString(self.domain.modifiedRiIdentRec.riRecord.location)){
                let params: LocationCodeListRequestDTO = {
                    locateCode:     self.domain.modifiedRiIdentRec.riRecord.location,
                    appliesToRi:    'T',
                    businessUnit:   self.userData.businessUnit,
                    queryLbu:       false,
                }
                self.riMaintenanceIdentificationService.getLocationFactoryRelList(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = self.getVariMessage(data.message);
                        self.tipSharedService.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let relations: LocationFactoryRelDTO[] = data.locationFactoryRelList;
                        let isMatchFound = relations.some(relation => relation.factoryCode == self.domain.modifiedRiIdentRec.riRecord.factoryCode);
                        if(!isMatchFound){
                            self.domain.modifiedRiIdentRec.riRecord.factoryCode = "";
                            let warningMessage = self.getVariMessage("FACTORY_INVALID_AGAINST_LOCATION");
                            self.tipSharedService.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }
                });
            }
        }
        this.valueChanged();
    }

    openWorkOrderFindForm() {
        this.findFormLoaded.workOrder = true;
        setTimeout(() => {

            this.workOrderFindForm.loadComponent().then(element => {
                element.showFindForm();
            })
        }, 0);
    }

    workOrderFindFormGridClickOK(rowData) {
       if (rowData && rowData.workOrder) {
            this.domain.modifiedRiIdentRec.riRecord.workOrder = rowData.workOrder;
            this.valueChanged();
        }
    }

    openCommodityFindForm() {
        this.findFormLoaded.commodity = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.commodityFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
        }, 0);
    }

    commodityFindFormGridClickOK(selectedRows) {

        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].commRefNum) {
            this.domain.modifiedRiIdentRec.riRecord.commRefNum = selectedRows[0].commRefNum;
            this.valueChanged();
        }
    }

    openPartFamilyFindForm() {
        this.findFormLoaded.partFamily = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.partFamilyFindForm.loadComponent().then(element => {
                element.showFindForm();
            })
        }, 0);
    }
    partFamilyFindFormGridClickOK(data) {

        if (data && data.length > 0 && data[0] && data[0].partFamily) {
            this.domain.modifiedRiIdentRec.riRecord.partFamily = data[0].partFamily;
            this.valueChanged();
        }
    }

    openCustomerFindForm() {
        this.findFormLoaded.customer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.customerFindForm.loadComponent().then(element => {
                element.showFindForm();
            })
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {

        if (selectedRow && selectedRow[0] && selectedRow[0].customer) {
            this.domain.modifiedRiIdentRec.riRecord.customerNumber = selectedRow[0].customer;
            this.domain.modifiedRiIdentRec.riRecord.customerName = selectedRow[0].customerName;
            this.valueChanged();
        }
    }

    openSupPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.focusId = 'supplierPartNumber';

            this.alternateFindForm.loadComponent().then(element => {
                element.showFindForm(true, this.domain.modifiedRiIdentRec.riRecord.partNumber);
            })
        }, 0);
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.focusId = 'mfgPartNumber';

            this.alternateFindForm.loadComponent().then(element => {
                element.showFindForm(true, this.domain.modifiedRiIdentRec.riRecord.partNumber);
            })
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {

        $( '#productTabId' ).trigger( 'click' );
        if (selectedRow) {
            if (this.focusId == 'supplierPartNumber' && selectedRow[0].supplierPartNumber) {
                this.domain.modifiedRiIdentRec.riRecord.supplierPartNumber = selectedRow[0].supplierPartNumber;
                this.valueChanged();
            } else if (this.focusId == 'mfgPartNumber' && selectedRow[0].mfgPartNumber) {
                this.domain.modifiedRiIdentRec.riRecord.mfgPartNumber = selectedRow[0].mfgPartNumber;
                this.valueChanged();
            }
        }
    }

    openPartGroupFindForm() {
        this.findFormLoaded.partgroup = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM

            this.partGroupFindForm.loadComponent().then(element => {
                element.showFindForm();
            })

        }, 0);
    }

    partGroupFindFormGridClickOK(selectedRow) {

        if (selectedRow && selectedRow[0] && selectedRow[0].partGroup) {
            this.domain.modifiedRiIdentRec.riRecord.partGroup = selectedRow[0].partGroup;
            this.valueChanged();
        }
    }

    openManufacturerFindForm() {
        this.findFormLoaded.manufacturer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM

            this.manufacturerFindForm.loadComponent().then(element => {
                element.showFindForm();
            })
        }, 0);
    }

    manufacturerFindFormGridClickOK(data) {

        if (data && data.length > 0 && data[0].manufacturer) {
            this.domain.modifiedRiIdentRec.riRecord.manufacturer = data[0].manufacturer;
            this.valueChanged();
        }
    }

    // Info Drill Down / Spy Glass

    whoModifiedDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.whoModified,
            this.lang().REVISED_BY,this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    partNumberDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.partNumber,this.lang().PART_NUMBER,this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER );
   }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.supplier,
            this.lang().SUPPLIER,this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER );
    }

    commRefNumDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.commRefNum,
            this.lang().COMMODITY_CODE,this.enums.INFO_DRILLDOWN_TYPE.COMMODITY );

    }

    startedByDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.startedBy,
            this.lang().STARTED_BY,this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    partBuyerDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.partBuyer,
            this.lang().BUYER,this.enums.INFO_DRILLDOWN_TYPE.BUYER );

    }

    manufacturerDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.manufacturer,
            this.lang().MANUFACTURER,this.enums.INFO_DRILLDOWN_TYPE.MANUFACTURER );

    }

    customerNumberDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.customerNumber,
            this.lang().CUSTOMER,this.enums.INFO_DRILLDOWN_TYPE.CUSTOMER );

    }

    showInfoDrilldownFrom(fieldData:string, caption:string, type:number, fieldData2?:string) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })

         }
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element);
    }

    updateSerialList(data) {
        this.transactList = lodash.cloneDeep(data);
        this.saveRITransactList(true).then((res:any) => {
            if (res.yes) {
                this.reinspectRecord();
            }
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isSerialized = (data.length) ? 'T' : 'F';
            this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (data.length) ? 'T' : 'F';
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {

            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.reinspectRecord();
            }
        });
    }

    reinspectRecord() {
        this.domain.modifiedRiIdentRec.riRecord.reinspect = 'T';
        this.criticalView.forEach(obj => {
            if (obj.bindValue == 'reinspect') obj.isReadOnly = true;
        });
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
    }

    updateTransactList(data) {
        this.transactList = lodash.cloneDeep(data);
        this.saveRITransactList(false).then((res:any) => {
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isLotControlled = (data.length) ? 'T' : 'F';
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
            }
        });
    }

    viewAuditTrail() {
        if (this.domain.modifiedRiIdentRec.riRecord && !this.domain.recordNew) {
            let params: RiAuditTrailModalParams = {
                "risn":         this.domain.modifiedRiIdentRec.riRecord.risn,
                "receiverNum":  this.domain.modifiedRiIdentRec.riRecord.receiverNum,
                "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit
            };

            this.riAuditTrailModal.loadComponent().then(element=>{
                element.openRiAuditTrailModal(params);
            });
        }
    }

    isRequiredFieldBasedOnValidationTypeAndAppliesToSI(validationTypeName, appliesToSiName) {
        // In UI Config there is no RI record (no inspOrigin); reflect the configured validation directly
        // so the asterisk/red border shows when the field is set to Validate.
        if (this.isFromRiUIConfig) {
            return this.domain.riSetup[validationTypeName] == 'V';
        }
        let inspOrigin = lodash.get(this, 'domain.modifiedRiIdentRec.riRecord.inspOrigin');
        return this.domain.riSetup[validationTypeName] == 'V'
            && (inspOrigin == 'R' || (inspOrigin == 'S' && this.domain.riSetup[appliesToSiName] == 'T'));
    }

    insertPoNumber() {
        this.findFormLoaded.poNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DO
            this.poNumberFindForm.loadComponent().then(element => {
                    element.showFindForm(this, false);
                })
        }, 0);
    }

    poNumberFindFormGridClickOK(selectedRow: PoNumberFindFormEvent) {
        this.domain.modifiedRiIdentRec.riRecord.poNumber = selectedRow[0].poNumber;
        this.domain.modifiedRiIdentRec.riRecord.lineNumber = selectedRow[0].poLine;
        this.domain.modifiedRiIdentRec.riRecord.releaseNum = selectedRow[0].releaseNum;
        this.domain.modifiedRiIdentRec.riRecord.partNumber = selectedRow[0].partNumber;
        this.loadedPartNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
        this.domain.modifiedRiIdentRec.riRecord.partRevision = selectedRow[0].partRevision;
        this.domain.modifiedRiIdentRec.riRecord.supplier = selectedRow[0].supplier;
        this.domain.modifiedRiIdentRec.riRecord.siteCode = selectedRow[0].siteCode;
        // Bug 2566191: Keep supplier and site code fields unlocked/editable in RI Maintenance
        // RI Maintenance screen is designed to correct data and should allow manual editing
        // this.lookUpUIElementById.get("supplier").isReadOnly = true;
        // this.lookUpUIElementById.get("siteCode").isReadOnly = true;
        this.handlePartNumberUpdate();
        this.updateSiteCode();
        this.valueChanged();
    }

    getPoData() {
        let shouldDisplayValidation = [ "V", "N", "L" ].includes(this.domain.riSetup.poNumberValidate);

        // Check if any PO fields have data entered
        let hasPoNumber = this.domain.modifiedRiIdentRec?.riRecord?.poNumber &&
                         !isNullOrEmptyString(this.domain.modifiedRiIdentRec.riRecord.poNumber);
        let hasLineNumber = this.domain.modifiedRiIdentRec?.riRecord?.lineNumber;
        let hasReleaseNum = this.domain.modifiedRiIdentRec?.riRecord?.releaseNum ||
                           this.domain.modifiedRiIdentRec?.riRecord?.releaseNum === 0;

        // Check if user has started entering any PO data
        let hasAnyPoData = hasPoNumber || hasLineNumber || hasReleaseNum;

        if (hasPoNumber && hasLineNumber && hasReleaseNum) {
            // All three PO fields are filled - proceed with validation
            let params = {
                "businessUnit": this.userData.businessUnit,
                "poNumber":     (this.domain.modifiedRiIdentRec.riRecord.poNumber).toUpperCase(),
                "poLine":       this.domain.modifiedRiIdentRec.riRecord.lineNumber,
                "releaseNum":   this.domain.modifiedRiIdentRec.riRecord.releaseNum
            };

            this.riMaintenanceIdentificationService.validatePO(params)
                .subscribe(data => {
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.poValidationFailure();
                        } else if(shouldDisplayValidation) {
                            if (this.domain.riSetup.poNumberValidate === 'L') {
                                this.warningMessage = this.lang()[message] + " " + this.lang().WOULD_YOU_LIKE_TO_CONTINUE;
                                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                    .then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                                            this.poValidationFailure();
                                        } else {
                                            this.poValidationSuccess(data, true);
                                        }
                                    });
                            } else {
                                this.warningMessage = this.lang()[message] + " " + this.lang().PLEASE_ENTER_CORRECT_INFO;
                                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                this.poValidationFailure();
                            }
                        }
                    } else {
                        this.poValidationSuccess(data, false);
                    }
                });
        }
    }

    poValidationSuccess(data: PartNumberResponseDTO, isInvalid: boolean): void {
        this.domain.modifiedRiIdentRec.riRecord.partNumber = data.partNumber;
        this.loadedPartNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
        this.domain.modifiedRiIdentRec.riRecord.supplier = data.supplier;
        this.domain.modifiedRiIdentRec.riRecord.partRevision = data.partRevision;
        this.domain.modifiedRiIdentRec.riRecord.siteCode = data.siteCode;
        // Bug 2566191: Keep supplier and site code fields unlocked/editable in RI Maintenance
        // RI Maintenance screen is designed to correct data and should allow manual editing
        // this.lookUpUIElementById.get("supplier").isReadOnly = !isInvalid;
        // this.lookUpUIElementById.get("siteCode").isReadOnly = this.lookUpUIElementById.get("siteCode").isLocked as boolean || !isInvalid;
        this.updateSiteCode();
        this.handlePartNumberUpdate();
    }

    poValidationFailure(): void {
        this.domain.modifiedRiIdentRec.riRecord.partNumber = "";
        this.loadedPartNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
        this.domain.modifiedRiIdentRec.riRecord.supplier = "";
        this.domain.modifiedRiIdentRec.riRecord.partRevision = "";
        this.domain.modifiedRiIdentRec.riRecord.siteCodeList = [];
        this.domain.modifiedRiIdentRec.riRecord.siteCode = "";
        this.domain.modifiedRiIdentRec.vname = "";
        this.lookUpUIElementById.get("supplier").isReadOnly = false;
        this.lookUpUIElementById.get("siteCode").isReadOnly = this.lookUpUIElementById.get("siteCode").isLocked ? true : false;
        this.handlePartNumberUpdate();
    }

    updateDataFromPartNumber(itemMaster: ItemMasterDTO): void {
        this.domain.modifiedRiIdentRec.riRecord.commRefNum = itemMaster.commRefNum;
        this.domain.modifiedRiIdentRec.riRecord.partBuyer = itemMaster.partBuyer;
        this.domain.modifiedRiIdentRec.riRecord.partGroup = itemMaster.partGroup;
        this.domain.modifiedRiIdentRec.riRecord.factoryCode = itemMaster.factoryCode;
        this.domain.modifiedRiIdentRec.riRecord.partRevision = itemMaster.partRevision;
        this.domain.modifiedRiIdentRec.riRecord.unitOfMeasure = itemMaster.unitOfMeasure;
        this.domain.modifiedRiIdentRec.riRecord.partFamily = itemMaster.partFamily;
        this.domain.modifiedRiIdentRec.riRecord.country = itemMaster.countryCode;
        this.domain.modifiedRiIdentRec.riRecord.drawingNumber = itemMaster.drawingNumber;
        this.domain.modifiedRiIdentRec.riRecord.partIsOnHold = itemMaster.partIsOnHold;
        this.domain.modifiedRiIdentRec.riRecord.hostOrganization = itemMaster.hostOrganization;
        this.domain.modifiedRiIdentRec.riRecord.snPattern = itemMaster.patternNumber;
    }


    isSupplierFieldReadOnly(): Promise<void> {
        let checkPONumber = !isObjectNullOrEmpty(this.domain.modifiedRiIdentRec) && !isObjectNullOrEmpty(this.domain.modifiedRiIdentRec.riRecord)
        && !isNullOrEmptyString(this.domain.modifiedRiIdentRec.riRecord.poNumber) && this.domain.modifiedRiIdentRec.riRecord.lineNumber
        && (this.domain.modifiedRiIdentRec.riRecord.releaseNum || this.domain.modifiedRiIdentRec.riRecord.releaseNum === 0);
        if(checkPONumber) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "poNumber":     (this.domain.modifiedRiIdentRec.riRecord.poNumber).toUpperCase(),
                "poLine":       this.domain.modifiedRiIdentRec.riRecord.lineNumber,
                "releaseNum":   this.domain.modifiedRiIdentRec.riRecord.releaseNum
            };

            return firstValueFrom(this.riMaintenanceIdentificationService.validatePO(params)).then(data => {
                if(!data.message) {
                    // Bug 2566191: Always keep supplier and site code fields unlocked in RI Maintenance
                    // RI Maintenance is designed to correct data, so fields should remain editable
                    this.supplierFieldReadOnly = false;
                    // OLD CODE (locked fields when supplier matched PO):
                    // if(this.domain.modifiedRiIdentRec.riRecord.supplier != data.supplier) {
                    //     this.supplierFieldReadOnly = false;
                    // } else {
                    //     this.supplierFieldReadOnly = true;
                    // }
                }
            }).catch(error => {
                console.error('Error validating PO in isSupplierFieldReadOnly:', error);
                // Set default state and continue
                this.supplierFieldReadOnly = false;
                return Promise.resolve();
            })
        } else {
            return Promise.resolve();
        }
    }

    getAttachmentSettings(isFieldsReadOnly: boolean): TipAttachmentSettings  {
        let attachmentSetting: TipAttachmentSettings = {
            "isViewOnly":          isFieldsReadOnly,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

}



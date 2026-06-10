'use strict';
import * as lodash from 'lodash';
import $log from 'hlog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild, effect } from '@angular/core';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ReceivingInspectionCommonController } from '../receivingInspectionCommonController';
import { ReceivingInspectionService } from '../receivingInspection.service';
import { ReceivingInspectionProcessDomain } from '../receivingInspectionProcess.domain';
import { ReceivingInspectionIdentificationService } from './receivingInspectionIdentification.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { RiParametersDomain } from '../../riAdministration/riParameters/riParameters.domain';
import { RIIdentificationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { PartCriticalityFindFormComponent, PartCriticalityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { FindFormProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { WarehouseFindFormComponent, WarehouseFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipModelNumberInfoFormComponent } from 'src/sm_client/app/components/common/tipModelNumberInfoForm/tipModelNumberInfoForm.component';
import { FindFormModelNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormModelNumberRequestDTO.model';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { RiAuditTrail } from '../receivingInspectionModals/RiAuditTrail/RiAuditTrail.component';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { RISerialNumber } from '../receivingInspectionModals/RISerialNumber/RISerialNumber.component';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { RITraceability } from '../receivingInspectionModals/RITraceability/RITraceability.component';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { RiRecord } from 'src/sm_client/app/common/dataservice/domain/riRecord.model';
import { TipValidationTypeInfoComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component';

@Component({
    selector: 'receiving-inspection-identification',
    templateUrl: './receivingInspectionIdentification.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipZoomMemoFormComponent,
        LocationFindFormComponent,
        LoginIdFindFormComponent,
        PartCriticalityFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        FactoryFindFormComponent,
        ProgramFindFormComponent,
        WarehouseFindFormComponent,
        PartGroupFindFormComponent,
        TipInfoDrilldownComponent,
        TipModelNumberInfoFormComponent,
        DataSegmentFindFormComponent,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        TipQaUiSignalComponent,
        RiAuditTrail,
        RISerialNumber,
        RITraceability,
        TipValidationTypeInfoComponent
    ]
})
export class ReceivingInspectionIdentification extends ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    refreshDataSource = signal<number>(0);
    isFieldsReadOnly: boolean;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;
    findFormLoaded: any;
    savedManufacturer: any;
    editAccessBasedOnModuleSetup: boolean;
    RIIdentDeliveryDateDetailGridContainer: string;
    RIIdentDeliveryDateDetailGridConfig: TipGridConfig<any>;
    deliveryDateDetailGrid = viewChild.required<GridComponent>(GridComponent);
    sortableOptionsRIDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsRevisionView: TipUiSortableOptions;
    receiving: boolean;
    updating: boolean;
    parentScope: ReceivingInspectionIdentification;
    adminUiDrawerSignal = viewChild(TipAdminUiDrawerComponent);
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormSignal = viewChild(LoginIdFindFormComponent);
    partCriticalityCodeFindForm = new LazyLoadedChildHelper<PartCriticalityFindFormComponent>();
    partCriticalityCodeFindFormSignal = viewChild(PartCriticalityFindFormComponent);
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormSignal = viewChild(ProjectFindFormComponent);
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    contractFindFormSignal = viewChild(ContractFindFormComponent);
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    factoryFindFormSignal = viewChild(FactoryFindFormComponent);
    programCodeFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    programCodeFindFormSignal = viewChild(ProgramFindFormComponent);
    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    warehouseFindFormSignal = viewChild(WarehouseFindFormComponent);
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFindFormSignal = viewChild(LocationFindFormComponent);
    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    partGroupFindFormSignal = viewChild(PartGroupFindFormComponent);
    zoomMemoFormIdent = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownSignal = viewChild(TipInfoDrilldownComponent);
    modelNumberInfoForm = new LazyLoadedChildHelper<TipModelNumberInfoFormComponent>();
    modelNumberInfoFormSignal = viewChild(TipModelNumberInfoFormComponent);
    riAuditTrail = new LazyLoadedChildHelper<RiAuditTrail>();
    riAuditTrailSignal = viewChild(RiAuditTrail);
    dataSegmentFindFormSignal = viewChild(DataSegmentFindFormComponent);
    riSerialNumberModal = new LazyLoadedChildHelper<RISerialNumber>();
    riSerialNumberModalSignal = viewChild(RISerialNumber);
    riTraceabilityModal = new LazyLoadedChildHelper<RITraceability>();
    riTraceabilityModalSignal = viewChild(RITraceability);

    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;

    constructor(public domain: ReceivingInspectionProcessDomain, public receivingInspectionIdentificationService: ReceivingInspectionIdentificationService,
        public receivingInspectionService: ReceivingInspectionService, public notificationService: NotificationService, public tipSharedService: TipSharedService,
        public riParametersDomain: RiParametersDomain, router: Router) {
		super('receivingInspectionIdentification', receivingInspectionService, domain, notificationService,
        tipSharedService, !tipSharedService.stateInfoService.getCurrentState().includes('uiconfiguration'), router);

        // Setup effect() blocks for LazyLoadedChildHelper components
        effect(() => {
            const element = this.adminUiDrawerSignal();
            if (element) {
                element.handleAdminUIPaneOpenClose('RIIdentificationParentId', false);
            }
        });

        effect(() => {
            const element = this.loginIdFindFormSignal();
            if (element) {
                this.loginIdFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.partCriticalityCodeFindFormSignal();
            if (element) {
                this.partCriticalityCodeFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.projectFindFormSignal();
            if (element) {
                this.projectFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.contractFindFormSignal();
            if (element) {
                this.contractFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.factoryFindFormSignal();
            if (element) {
                this.factoryFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.programCodeFindFormSignal();
            if (element) {
                this.programCodeFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.warehouseFindFormSignal();
            if (element) {
                this.warehouseFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.locationFindFormSignal();
            if (element) {
                this.locationFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.partGroupFindFormSignal();
            if (element) {
                this.partGroupFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.infoDrillDownSignal();
            if (element) {
                this.infoDrillDown.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.modelNumberInfoFormSignal();
            if (element) {
                this.modelNumberInfoForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riAuditTrailSignal();
            if (element) {
                this.riAuditTrail.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.dataSegmentFindFormSignal();
            if (element) {
                this.dataSegmentFindForm.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riSerialNumberModalSignal();
            if (element) {
                this.riSerialNumberModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const element = this.riTraceabilityModalSignal();
            if (element) {
                this.riTraceabilityModal.componentSetter(element);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const customData = this.domain.customElementData();
            this.criticalView.update(elements => elements.map(el => ({
                ...el,
                dataSource: el.isCustomElement ? customData : el.dataSource
            })));
            this.revisionView.update(elements => elements.map(el => ({
                ...el,
                dataSource: el.isCustomElement ? customData : el.dataSource
            })));
            this.RIDrawerView.update(elements => elements.map(el => ({
                ...el,
                dataSource: el.isCustomElement ? customData : el.dataSource
            })));
        }, { allowSignalWrites: true });

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.stateInfoService = tipSharedService.stateInfoService;
        this.domain.updateRiSetup = this.updateRiSetup.bind(this);
    }

    ngOnInit(): void {
        super.onInit();
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.domain.stateToReturn = this.stateParams.stateToReturn != null ? this.stateParams.stateToReturn : null;
        this.domain.sessionSn = this.stateParams.sessionSn != null ? this.stateParams.sessionSn : null;
        if (this.stateParams.risn != null) {
            this.domain.currentSelectedRI.risn = this.stateParams.risn;
        }
        this.parentScope = this;
        this.isFromRiUIConfig = false;
        this.findFormLoaded = {};
        this.savedManufacturer = null;
        this.state = this.tipSharedService.stateInfoService.stateInfo.currentState;

        this.editAccessBasedOnModuleSetup = this.isEditAllowedBasedOnInspectionOrigin() && (this.domain.allowViewEditInspections || (!objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId));

        // Initial field readonly calculation
       // this.updateFieldReadOnlyStatus();

        this.RIIdentDeliveryDateDetailGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_IDENT_DELIVERY_DATE_DETAIL_GRID_CONTAINER;

        this.subscribeToEventQueueService(this.domain, 'RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            this.initializeRiIdentificationFields();
        });

        this.subscribeToEventQueueService(this.domain, 'RECEIVING_INSPECTION_INITIALIZE_LAYOUT', () => {
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.domain, 'RECEIVING_INSPECTION_IDENTIFICATION_SAVE_CUSTOM_ELEMENTS', () => {
            this.saveCustomElementsData();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_RECEIVING_INSPECTION_CHANGES', () => {
            this.setIsFieldReadOnly();
            this.initializeUILayout();
        });

        // Event subscription for immediate UI updates after initiation
        this.subscribeToEventQueueService(this.domain, 'REFRESH_UI_FIELD_STATES', () => {
            this.setIsFieldReadOnly();
        });

        this.subscribeToEventQueueService(this.riParametersDomain, 'RI_SETUP_LOADED', (event) => {
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            // event.payload is the save flag; the callback receives the AppEvent, so checking it directly always saved on navigation instead of reloading.
            if (event && event.payload) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        if(this.domain.setIdentificationToEditMode) {
            this.domain.setIdentificationToEditMode = false;
            this.setIdentificationToEditMode();
        }

        this.subscribeToEventQueueService(this.riParametersDomain, 'CANCEL_RI_PARAMETERS_CHANGES', () => {
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.riParametersDomain, 'CREATE_RI_PARAMETER_REVISION', () => {
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_RECEIVING_INSPECTION_CHANGES', () => {
            this.transactList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);

            this.saveRITransactList(false, false).then(res => {
                this.domain.modifiedRiIdentRec.transactList = res["transactList"];
            });
        });

        this.subscribeToEventQueueService(this.riParametersDomain, 'UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, 'CUSTOM_DATE_TIME_MODIFIED', () => {
            this.valueChanged();
        });

        this.subscribeToEventQueueService(this.domain, 'ADD_RI_DATA_SEGMENT', () => {
            this.updateRIIdentification(this);
        });

        this.subscribeToEventQueueService(this.domain, 'EDIT_RECEIVING_INSPECTION_IDENTIFICATION', () => {
              this.setIdentificationToEditMode()
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        if (this.stateInfoService.getCurrentState().includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.setLanguageFromUiConfiguration();
        }

        this.RIIdentDeliveryDateDetailGridConfig = this.listGetDeliveryDateDetailGridConfig(this);
        this.zoomMemoForm = this.zoomMemoFormIdent();
        if (!objectIsEmpty(this.domain.currentSelectedRI) && this.domain.isIdentificationTabEdited == false) {
            this.initializeRiIdentificationFields();
        } else {
            this.initializeUILayout();
        }

    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "riParametersDomain.localizationService.modifiedLang", null);

        if (lang) {
            this.lang.set(lang);
        }
        GridHelper.updateGridColumns(this.deliveryDateDetailGrid(),
            this.receivingInspectionIdentificationService.getListGridColumns(this.lang()));
    }

    initializeRiIdentificationFields() {
        this.setIsFieldReadOnly();

        // BUGFIX: During initiation, do NOT overwrite modifiedRiIdentRec with cached riIdentRec data
        // The initiation flow saves serial numbers to modifiedRiIdentRec.transactList, then loads criteria.
        // After criteria loading, RECEIVING_INSPECTION_RECORD_CHANGED event triggers this method.
        // If we call processIdentificationData with cached riIdentRec, it will overwrite the freshly saved serials.
        // Solution: Skip processIdentificationData during initiation/pending initialization to preserve transactList.
        if (this.domain.isInitiationStarted || this.domain.isPendingInitialization) {
            this.initializeUILayout();
            return Promise.resolve();
        }

        // Performance optimization: Only fetch getRIIdent if data is not already cached in domain (saves 50-500ms per call)
        // The identification data is already loaded by parent/list/criteria/results components and stored in domain.riIdentRec
        // domain.riIdentRec is updated when: (1) row selection, (2) identification tab save, (3) initiation, (4) criteria/results operations
        // Only fetch fresh data if: (1) riIdentRec is empty, or (2) it's for a different record, or (3) cache has been invalidated
        const needsFetch = !this.domain.riIdentRec ||
                          !this.domain.riIdentRec.riRecord ||
                          this.domain.riIdentRec.riRecord.risn !== this.domain.currentSelectedRI.risn ||
                          this.domain.riIdentRecCacheInvalidated;

        if (needsFetch) {
            // Fetch from server - data not cached or different record
            let params: RIIdentificationRequestDTO = {};
            params.risn = this.domain.currentSelectedRI.risn;
            params.businessUnit = this.userData.businessUnit;
            return firstValueFrom(this.receivingInspectionIdentificationService.getRIIdent(params)).then(data => {
                $log.info("getRIIdent results (fetched from server): ", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.processIdentificationData(data);
                    // Clear the invalidation flag after successful fetch
                    this.domain.riIdentRecCacheInvalidated = false;
                }
            });
        } else {
            // Use cached data from domain (already loaded by another component)
            $log.info("getRIIdent results (using cached data from domain)");
            this.processIdentificationData(this.domain.riIdentRec);
            return Promise.resolve();
        }
    }

    private processIdentificationData(data: any) {
        this.formatDate(data.riRecord);
        this.domain.riIdentRec = data;
        if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
            this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate).toDateString();
        }

        // COMMENTED OUT: Defensive fix that's unnecessary because we now skip calling this method entirely during initiation
        // The actual fix is in initializeRiIdentificationFields() which returns early if isInitiationStarted || isPendingInitialization
        // This preservation logic was defensive but is not needed since processIdentificationData() is never called during initiation
        // const preservedTransactList = (this.domain.isInitiationStarted || this.domain.isPendingInitialization) &&
        //                               this.domain.modifiedRiIdentRec?.transactList?.length > 0
        //     ? lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList)
        //     : null;

        this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
        // COMMENTED OUT: Restore logic corresponding to preservation above
        // if (preservedTransactList !== null) {
        //     this.domain.modifiedRiIdentRec.transactList = preservedTransactList;
        // }

        this.deliveryDateDetailGrid().getGridInstance().refresh();
        this.deliveryDateDetailGrid().getGridInstance().repaint();
        this.setIsFieldReadOnly();
        this.initializeUILayout();
    }

    setIsFieldReadOnly() {
        // Normal behavior for all records
        const inspStatus = this.getInspStatus(); // Get status once to avoid type issues

        this.isFieldsReadOnly = !this.isEditAllowedBasedOnInspectionOrigin() ||
                               this.domain.isScreenReadOnly ||
                               objectIsEmpty(this.domain.currentSelectedRI) ||
                               (inspStatus == 'W' && !this.domain.isInitiationStarted && !this.domain.isPendingInitialization) ||
                               this.domain.readOnlyRiRecord ||
                               (inspStatus == 'C' && this.domain.riPwAdmin.editClosedInsp == 'F');
    }

    formatDate(riRecord) {
        riRecord.dateInsp = riRecord.dateInsp ? new Date(riRecord.dateInsp) : null;
        riRecord.dateCreated = riRecord.dateCreated ? new Date(riRecord.dateCreated) : null;
        riRecord.srcDateInserted = riRecord.srcDateInserted ? new Date(riRecord.srcDateInserted) : null;
    }

    initializeUILayout() {
        this.loadUILayoutRIIdent().then(()=>{
            if (this.domain && this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
                this.formatDate(this.domain.modifiedRiIdentRec.riRecord);
            }
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.RIDrawerView());
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView());
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.revisionView());
            let combinedArrayOfAllSection = [ this.RIDrawerView(), this.criticalView(), this.revisionView() ];
            this.domain.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
            //38336 - Need to make whoResp read only for RI and editable for SI
            if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord
                && this.domain.modifiedRiIdentRec.riRecord.inspOrigin === "R" && this.domain.lookUpUIElementById
                && !this.domain.lookUpUIElementById.get("whoResp").isReadOnly) {
                this.domain.lookUpUIElementById.get("whoResp").isReadOnly = true;
            }
            // 2069279: make receipt number editable for HOST_MRP_TYPE==TIPQA
            if(this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord
                && this.domain.modifiedRiIdentRec.riRecord.hostMrpType !== "TIPQA"
            ) {
                this.domain.lookUpUIElementById.get("receiptNumber").isReadOnly = true;
            }
            if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
                this.savedManufacturer = this.domain.modifiedRiIdentRec.riRecord.manufacturer;
            } else {
                this.savedManufacturer = null;
            }
            this.loadCustomElementsData();
            if (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.risn > 0) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.modifiedRiIdentRec.riRecord.risn).then( data => {
                    if (!objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            //Only two fields are editable in screen
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.modifiedRiIdentRec.riRecord);
                        }
                    }
                });
            }
            if (this.isFromRiUIConfig) {
                this.uiConfigSetup(); //Only for Ri Setup
            }
        });
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.RIDrawerView(), this.criticalView(), this.revisionView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.RIDrawerView(), this.criticalView(), this.revisionView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateRiSetup.bind(this));
    }

    setTypeCodes() {
        let self = this;
        if (!self.domain.riSetup.riSetupPk) {
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        }
        if (self.domain.lookUpUIElementById) {
            self.domain.lookUpUIElementById.get("siteCode").isLocked = self.domain.riSetup.lockSiteCode == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("poNumber").isLocked = self.domain.riSetup.lockPoFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("lineNumber").isLocked = self.domain.riSetup.lockPoLineFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("wdsProject").isLocked = self.domain.riSetup.lockProjectFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("contract").isLocked = self.domain.riSetup.lockContractFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("partCriticalityCode").isLocked = self.domain.riSetup.lockPartCritCodeFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("partGroup").isLocked = self.domain.riSetup.lockPartGroupFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("supplier").validationType = self.domain.riSetup.supplierValidate;
            self.domain.lookUpUIElementById.get("poNumber").validationType = self.domain.riSetup.poNumberValidate;
            self.domain.lookUpUIElementById.get("commRefNum").validationType = self.domain.riSetup.commCodeValidate;
            self.domain.lookUpUIElementById.get("wdsProject").validationType = self.domain.riSetup.projectValidate;
            self.domain.lookUpUIElementById.get("contract").validationType = self.domain.riSetup.contractValidate;
            self.domain.lookUpUIElementById.get("partGroup").validationType = self.domain.riSetup.partGroupValidate;
            self.domain.lookUpUIElementById.get("hostOrderNumber").validationType = self.domain.riSetup.hostOrderNumValidate;
            self.domain.lookUpUIElementById.get("factoryCode").validationType = self.domain.riSetup.factoryValidate;
            self.domain.lookUpUIElementById.get("programCode").validationType = self.domain.riSetup.programValidate;
            self.domain.lookUpUIElementById.get("location").validationType = self.domain.riSetup.locationValidate;
            self.domain.lookUpUIElementById.get("warehouse").validationType = self.domain.riSetup.warehouseValidate;
            self.domain.lookUpUIElementById.get("supplierPartNumber").validationType = self.domain.riSetup.supplierPartNumValidate;
            self.domain.lookUpUIElementById.get("manufacturer").validationType = self.domain.riSetup.manufactrValidate;
            self.domain.lookUpUIElementById.get("salesOrderNumber").validationType = self.domain.riSetup.salesOrdNumValidate;
            self.domain.lookUpUIElementById.get("salesOrderLineNumber").validationType = self.domain.riSetup.salesOrdLineNumValidate;
            self.domain.lookUpUIElementById.get("mfgProcessRef").validationType = self.domain.riSetup.manProcessRefValidate;
            self.domain.lookUpUIElementById.get("mfgPartNumber").validationType = self.domain.riSetup.manPartNumValidate;
            self.domain.lookUpUIElementById.get("partFamily").validationType = self.domain.riSetup.partFamilyValidate;
            self.domain.lookUpUIElementById.get("partCriticalityCode").validationType = self.domain.riSetup.partCritCodeValidate;

            // applies to SI
            self.domain.lookUpUIElementById.get("location").appliesToSi = self.domain.riSetup.appliesToSiLoc == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("manufacturer").appliesToSi = self.domain.riSetup.appliesToSiMan == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("factoryCode").appliesToSi = self.domain.riSetup.appliesToSiFac == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("wdsProject").appliesToSi = self.domain.riSetup.appliesToSiProj == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("supplier").appliesToSi = self.domain.riSetup.appliesToSiSup == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("poNumber").appliesToSi = self.domain.riSetup.appliesToSiPoNumber == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("programCode").appliesToSi = self.domain.riSetup.appliesToSiProgram == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("partFamily").appliesToSi = self.domain.riSetup.appliesToSiPartFamily == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("contract").appliesToSi = self.domain.riSetup.appliesToSiContract == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("partCriticalityCode").appliesToSi = self.domain.riSetup.appliesToSiPartCritCode == 'T' ? true : false;
            self.domain.lookUpUIElementById.get("partGroup").appliesToSi = self.domain.riSetup.appliesToSiPartGroup == 'T' ? true : false;
        }
    }

    updateRiSetup() {
        if (!this.isFromRiUIConfig) {
            this.setTypeCodes();
            return;
        }
        this.updateCustomElementValidations(this);
        this.riParametersDomain.recordIsEdited = true;
        this.domain.riSetup.lockSiteCode = this.domain.lookUpUIElementById.get("siteCode").isLocked ? 'T' : 'F';
        this.domain.riSetup.lockPoFld = this.domain.lookUpUIElementById.get("poNumber").isLocked ? 'T' : 'F';
        this.domain.riSetup.lockPoLineFld = this.domain.lookUpUIElementById.get("lineNumber").isLocked ? 'T' : 'F';
        this.domain.riSetup.lockProjectFld = this.domain.lookUpUIElementById.get("wdsProject").isLocked ? 'T' : 'F';
        this.domain.riSetup.lockContractFld = this.domain.lookUpUIElementById.get("contract").isLocked ? 'T' : 'F';
        this.domain.riSetup.lockPartCritCodeFld = this.domain.lookUpUIElementById.get("partCriticalityCode").isLocked ? 'T' : 'F';
        this.domain.riSetup.lockPartGroupFld = this.domain.lookUpUIElementById.get("partGroup").isLocked ? 'T' : 'F';

        this.domain.riSetup.supplierValidate = this.domain.lookUpUIElementById.get("supplier").validationType;
        this.domain.riSetup.poNumberValidate = this.domain.lookUpUIElementById.get("poNumber").validationType;
        this.domain.riSetup.commCodeValidate = this.domain.lookUpUIElementById.get("commRefNum").validationType;
        this.domain.riSetup.projectValidate = this.domain.lookUpUIElementById.get("wdsProject").validationType;
        this.domain.riSetup.contractValidate = this.domain.lookUpUIElementById.get("contract").validationType;
        this.domain.riSetup.partGroupValidate = this.domain.lookUpUIElementById.get("partGroup").validationType;
        this.domain.riSetup.hostOrderNumValidate = this.domain.lookUpUIElementById.get("hostOrderNumber").validationType;
        this.domain.riSetup.factoryValidate = this.domain.lookUpUIElementById.get("factoryCode").validationType;
        this.domain.riSetup.programValidate = this.domain.lookUpUIElementById.get("programCode").validationType;
        this.domain.riSetup.locationValidate = this.domain.lookUpUIElementById.get("location").validationType;
        this.domain.riSetup.warehouseValidate = this.domain.lookUpUIElementById.get("warehouse").validationType;
        this.domain.riSetup.supplierPartNumValidate = this.domain.lookUpUIElementById.get("supplierPartNumber").validationType;
        this.domain.riSetup.manufactrValidate = this.domain.lookUpUIElementById.get("manufacturer").validationType;
        this.domain.riSetup.salesOrdNumValidate = this.domain.lookUpUIElementById.get("salesOrderNumber").validationType;
        this.domain.riSetup.salesOrdLineNumValidate = this.domain.lookUpUIElementById.get("salesOrderLineNumber").validationType;
        this.domain.riSetup.manProcessRefValidate = this.domain.lookUpUIElementById.get("mfgProcessRef").validationType;
        this.domain.riSetup.manPartNumValidate = this.domain.lookUpUIElementById.get("mfgPartNumber").validationType;
        this.domain.riSetup.partFamilyValidate = this.domain.lookUpUIElementById.get("partFamily").validationType;
        this.domain.riSetup.partCritCodeValidate = this.domain.lookUpUIElementById.get("partCriticalityCode").validationType;

        // applies to SI
        this.domain.riSetup.appliesToSiLoc = this.domain.lookUpUIElementById.get("location").appliesToSi ? 'T' : 'F';
        this.domain.riSetup.appliesToSiMan = this.domain.lookUpUIElementById.get("manufacturer").appliesToSi ? 'T' : 'F';
        this.domain.riSetup.appliesToSiFac = this.domain.lookUpUIElementById.get("factoryCode").appliesToSi ? 'T' : 'F';
        this.domain.riSetup.appliesToSiProj = this.domain.lookUpUIElementById.get("wdsProject").appliesToSi ? 'T' : 'F';
        this.domain.riSetup.appliesToSiSup = this.domain.lookUpUIElementById.get("supplier").appliesToSi ? 'T' : 'F';
        this.domain.riSetup.appliesToSiPoNumber = this.domain.lookUpUIElementById.get("poNumber").appliesToSi ? 'T' : 'F';
        this.domain.riSetup.appliesToSiProgram = this.domain.lookUpUIElementById.get("programCode").appliesToSi ? 'T' : 'F';
        this.domain.riSetup.appliesToSiPartFamily = this.domain.lookUpUIElementById.get("partFamily").appliesToSi ? 'T' : 'F';
        this.domain.riSetup.appliesToSiContract = this.domain.lookUpUIElementById.get("contract").appliesToSi ? 'T' : 'F';
        this.domain.riSetup.appliesToSiPartCritCode = this.domain.lookUpUIElementById.get("partCriticalityCode").appliesToSi ? 'T' : 'F';
        this.domain.riSetup.appliesToSiPartGroup = this.domain.lookUpUIElementById.get("partGroup").appliesToSi ? 'T' : 'F';

        this.riParametersDomain.currentSelectedRevision = this.domain.riSetup;
        // Immediately reflect the validation selection (asterisk/red border) on every validate-capable field, without waiting for a reload.
        [this.RIDrawerView(), this.criticalView(), this.revisionView()].forEach(view => {
            view.forEach(el => {
                if (el.isValidationIconVisible) { el.isRequired = el.validationType == 'V'; }
            });
        });
        this.refreshDataSource.set(this.refreshDataSource() + 1);
    }

    loadUILayoutRIIdent() {
        this.updateSiteCode();
        let self = this;
        this.setIsFieldReadOnly();
        this.getDefaultUIConfig();
        if (self.isFromRiUIConfig && self.riParametersDomain.identificationUILayoutChanged) {
            let uiLayoutObj = JSON.parse(self.riParametersDomain.identificationUILayout);
            self.processUILayoutString(uiLayoutObj);
            return new Promise((resolve, reject) => {
                return resolve([]);
            });
        }
        return new Promise((resolve, reject) => {
            this.loadCustomElements(this.isFieldsReadOnly).then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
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
                    resolve([]);
                });
            });
        });
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.RIDrawerView, uiLayoutObj.revisionView, uiLayoutObj.criticalView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.RIDrawerView(), this.revisionView(), this.criticalView() ]);
        if (uiLayoutObj.RIDrawerView) {
            this.RIDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.RIDrawerView, this.RIDrawerView(), allSavedElements, allDefaultElements));
        }
        if (uiLayoutObj.revisionView) {
            this.revisionView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.revisionView, this.revisionView(), allSavedElements, allDefaultElements));
        }
        if (uiLayoutObj.criticalView) {
            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
        }

        if (this.isFromRiUIConfig && this.riParametersDomain.isScreenReadOnly) {
            uiLayoutUtils.disableValidationIcons(this.revisionView());
            uiLayoutUtils.disableValidationIcons(this.criticalView());
            uiLayoutUtils.disableValidationIcons(this.RIDrawerView());
        }
    }

    saveConfiguration() {
        // this.riParametersDomain.stateController.saveChanges(true).then(success => {
        //     if (success) {
        // this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);

        this.updateRecordsToElementsRelation();

        let RIDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.RIDrawerView(), true);
        let revisionView = uiLayoutUtils.getViewWithoutDataSources(this.revisionView(), true);
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);

        let uiLayout = { "RIDrawerView": RIDrawerView, "revisionView": revisionView, "criticalView": criticalView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     'RI',
            "typeRev":      this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // this.initializeUILayout();
        });
        //     }
        // });
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsRIDrawer = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.RIDrawerView().map((i) => {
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
                    this.criticalView().map((i) => {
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
                    this.revisionView().map((i) => {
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
        if (this.userData.isWebAdmin == false || !this.isFromRiUIConfig
            || this.riParametersDomain.recordIsEdited
            || (this.isFromRiUIConfig && this.riParametersDomain.isScreenReadOnly)) {
            this.sortableOptionsRIDrawer = {
                "disabled": true};
            this.sortableOptionsCriticalView = {
                "disabled": true};
            this.sortableOptionsRevisionView = {
                "disabled": true};
        }
    }

    updateRIIdentification(self) {
        console.log('updateRiIdentifciation');
        let RIDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.RIDrawerView(), true);
        let revisionView = uiLayoutUtils.getViewWithoutDataSources(this.revisionView(), true);
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);

        let uiLayout = {
            "RIDrawerView": RIDrawerView,
            "revisionView": revisionView,
            "criticalView": criticalView};
        let uiLayoutString = JSON.stringify(uiLayout);
        self.riParametersDomain.identificationUILayout = uiLayoutString;
        self.riParametersDomain.identificationUILayoutChanged = true;
        self.riParametersDomain.recordIsEdited = true;
    }

    listGetDeliveryDateDetailGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.RIIdentDeliveryDateDetailGridContainer);
        gridConfig.columns = self.receivingInspectionIdentificationService.getListGridColumns(self.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        return gridConfig;
    }

    getDefaultUIConfig() {
        this.RIDrawerView.set([
            {
                "id":                      "wdsProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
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
                "id":                      "receiptNumber",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "RECEIPT_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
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
                "id":                      "customerName",
                "elementType":             "input",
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
                "helpdoc_key":             "CUSTOMER_NAME"
            }
        ]);
        this.revisionView.set([
            {
                "id":                      "whoModified",
                "elementType":             "input",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "whoModified",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.whoModifiedDrillDownOpen.bind(this),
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
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "revision",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "dateModified",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            }
    ]);
        this.criticalView.set([
            {
                "id":                      "partNumber",
                "elementType":             "input",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "partNumber",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.partNumberDrillDownOpen.bind(this),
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
                "dataSource":              this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "partDesc",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "partIsOnHold",
                "elementType":             "uicheckbox",
                "displayLabelID":          "ON_HOLD",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "partIsOnHold",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ON_HOLD_CHKBX"
            },
            {
                "id":                       "supplier",
                "elementType":              "input",
                "displayLabelID":           "SUPPLIER",
                "isVisible":                true,
                "isReadOnly":               true,
                "isRequired":               this.domain.riSetup.supplierValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['supplier'],
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                255,
                "bindValue":                "supplier",
                "ngChangeEvent":            this.valueChanged.bind(this),
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "isDrilldown":              true,
                "drilldownClickEvent":      this.supplierDrillDownOpen.bind(this),
                "helpdoc_key":              "SUPPLIER"
            },
            {
                "id":                      "vname",
                "elementType":             "input",
                "displayLabelID":          "SUPPLIER_NAME",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "vname",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "isReadOnly":              !this.isFromRiUIConfig || this.isFieldsReadOnly || this.domain.riSetup.lockSiteCode == 'T',
                "isRequired":              this.domain.riSetup.supplierValidate == 'V' && this.userData.businessUnitObj.activateSupplierBySiteCode == 'T',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['siteCode'],
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "siteCode",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "dropdownselection":       'siteCodeList',
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "inspPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "inspPriority",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY"
            },
            {
                "id":                       "partCriticalityCode",
                "elementType":              "searchableinput",
                "displayLabelID":           "PART_CRITICALITY_CODE",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly || this.domain.riSetup.lockPartCritCodeFld == 'T',
                "isRequired":               this.isRequiredFieldBasedOnValidationTypeAndAppliesToSI('partCritCodeValidate', 'appliesToSiPartCritCode'),
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['partCriticalityCode'],
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                15,
                "bindValue":                "partCriticalityCode",
                "ngChangeEvent":            this.handlePartCriticalityCodeUpdate.bind(this),
                "isLockIconVisible":        true,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEvent":             this.openPartCriticalityFindForm.bind(this),
                "helpdoc_key":              "PART_CRITICALITY"
            },
            {
                "id":                       "poNumber",
                "elementType":              "input",
                "displayLabelID":           "PO_NUMBER",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly || this.domain.riSetup.lockPoFld == 'T',
                "isRequired":               this.domain.riSetup.poNumberValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['poNumber'],
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                20,
                "bindValue":                "poNumber",
                "ngChangeEvent":            this.valueChanged.bind(this),
                "isLockIconVisible":        true,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "helpdoc_key":              "PO_NUMBER"
            },
            {
                "id":                      "releaseNum",
                "elementType":             "number",
                "displayLabelID":          "RELEASE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.lockPoFld == 'T',
                "isRequired":              this.domain.riSetup.poNumberValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               10,
                "bindValue":               "releaseNum",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "partCriticalityDesc",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "partCriticalityDesc",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"
            },
            {
                "id":                      "lineNumber",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.lockPoLineFld == 'T',
                "isRequired":              this.domain.riSetup.poNumberValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               10,
                "bindValue":               "lineNumber",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_LINE_NUMBER"
            },
            {
                "id":                      "receiverNum",
                "elementType":             "input",
                "displayLabelID":          "RECEIVER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "receiverNum",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECEIVER_NUMBER"
            },
            {
                "id":                      "enterpriseIdentifier",
                "elementType":             "input",
                "displayLabelID":          "ENTERPRISE_IDENTIFIER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "enterpriseIdentifier",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ENTERPRISE_IDENTIFIER"
            },
            {
                "id":                      "risn",
                "elementType":             "input",
                "displayLabelID":          "SEQUENCE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "risn",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"
            },
            {
                "id":                      "receiptLine",
                "elementType":             "input",
                "displayLabelID":          "RECEIPT_LINE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "receiptLine",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECEIPT_LINE"
            },
            {
                "id":                      "workOrder",
                "elementType":             "input",
                "displayLabelID":          "WORK_ORDER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "workOrder",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "WORK_ORDER"
            },
            {
                "id":                      "lotQty",
                "elementType":             "input",
                "displayLabelID":          "LOT_QUANTITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "lotQty",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_QUANTITY"
            },
            {
                "id":                      "unitOfMeasure",
                "elementType":             "input",
                "displayLabelID":          "INVENTORY_UOM",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "unitOfMeasure",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "UNIT_OF_MEASURE"
            },
            {
                "id":                      "purchaseUom",
                "elementType":             "input",
                "displayLabelID":          "PURCHASE_UOM",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "purchasingUom",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PURCHASE_UOM"
            },
            {
                "id":                      "stepOrder",
                "elementType":             "input",
                "displayLabelID":          "OPERATION_STEP_ORDER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "stepOrder",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "stepOrderDesc",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"
            },
            {
                "id":                      "commRefNum",
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.commCodeValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "commRefNum",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.commRefNumDrillDownOpen.bind(this),
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                       "wdsProject",
                "elementType":              "searchableinput",
                "displayLabelID":           "PROJECT",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly || this.domain.riSetup.lockProjectFld == 'T',
                "isRequired":               this.domain.riSetup.projectValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['wdsProject'],
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                255,
                "bindValue":                "wdsProject",
                "ngChangeEvent":            this.valueChanged.bind(this),
                "ngBlurEvent":              this.getProjectData.bind(this),
                "isLockIconVisible":        true,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEvent":             this.openProjectFindForm.bind(this),
                "helpdoc_key":              "PROJECT_NUMBER"
            },
            {
                "id":                      "autoReceiver",
                "elementType":             "uicheckbox",
                "displayLabelID":          "AUTOMATED_RECEIVER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "autoReceiver",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "reinspect",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REINSPECTION_CB"
            },
            {
                "id":                       "contract",
                "elementType":              "searchableinput",
                "displayLabelID":           "CONTRACT",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly || this.domain.riSetup.lockContractFld == 'T',
                "isRequired":               this.domain.riSetup.contractValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['contract'],
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                255,
                "bindValue":                "contract",
                "ngChangeEvent":            this.valueChanged.bind(this),
                "isLockIconVisible":        true,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEvent":             this.openContractFindForm.bind(this),
                "helpdoc_key":              "CONTRACT"
            },
            {
                "id":                      "dateRec",
                "elementType":             "input",
                "displayLabelID":          "DATE_RECEIVED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "dateRec",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_RECEIVED"
            },
            {
                "id":                      "dueDate",
                "elementType":             "input",
                "displayLabelID":          "DATE_MRP_NEEDED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "dueDate",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_MRP_NEEDS"
            },
            {
                "id":                      "inspOrigin",
                "elementType":             "input",
                "displayLabelID":          "INSPECTION_ORIGIN",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "inspOrigin",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "inspStatus",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_STATUS"
            },
            {
                "id":                      "iitype",
                "elementType":             "input",
                "displayLabelID":          "INSPECTION_TYPE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "iitype",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_TYPE"
            },
            {
                "id":                      "dateInsp",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_INSP_STARTED",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.alwDtEntOnLot == 'F',
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "dateInsp",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_STARTED"
            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "startedBy",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.startedByDrillDownOpen.bind(this),
                "helpdoc_key":             "STARTED_BY"
            },
            {
                "id":                      "srcDateInserted",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_SOURCE_INSERTED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "srcDateInserted",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_INSERTED"
            },
            {
                "id":                      "srcsn",
                "elementType":             "input",
                "displayLabelID":          "SOURCE_INSPECTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "srcsn",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "hostOrganization",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "HOST_ORGANIZATION"
            },
            {
                "id":                       "partGroup",
                "elementType":              "searchableinput",
                "displayLabelID":           "PART_GROUP",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly || this.domain.riSetup.lockPartGroupFld == 'T',
                "isRequired":               this.isRequiredFieldBasedOnValidationTypeAndAppliesToSI('partGroupValidate', 'appliesToSiPartGroup'),
                "drawRedBorder":            false,
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                20,
                "bindValue":                "partGroup",
                "ngChangeEvent":            this.valueChanged.bind(this),
                "isLockIconVisible":        true,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEvent":             this.openPartGroupFindForm.bind(this),
                "helpdoc_key":              "PART_GROUP"
            },
            {
                "id":                      "hostOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "HOST_ORDER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              this.domain.riSetup.hostOrderNumValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               50,
                "bindValue":               "hostOrderNumber",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             'HOST_ORDER_NUMBER'
            },
            {
                "id":                      "partRevision",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.allowModPartRev == 'F',
                "isRequired":              false,
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['partRevision'],
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               20,
                "bindValue":               "partRevision",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             'PART_REVISION'
            },
            {
                "id":                      "currentOperation",
                "elementType":             "input",
                "displayLabelID":          "CURRENT_OPERATION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "currentOperation",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "currentOperDesc",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"
            },
            {
                "id":                       "factoryCode",
                "elementType":              "searchableinput",
                "displayLabelID":           "FACTORY_CODE",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly,
                "isRequired":               this.domain.riSetup.factoryValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['factoryCode'],
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                255,
                "bindValue":                "factoryCode",
                "ngChangeEvent":            this.valueChanged.bind(this),
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEvent":             this.openFactoryFindForm.bind(this),
                "ngBlurEvent":              this.locationCodeOrFactoryCodeChanged.bind(this),
                "helpdoc_key":              "FACTORY_CODE"
            },
            {
                "id":                       "programCode",
                "elementType":              "searchableinput",
                "displayLabelID":           "PROGRAM_CODE",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly,
                "isRequired":               this.domain.riSetup.programValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['programCode'],
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                20,
                "bindValue":                "programCode",
                "ngChangeEvent":            this.valueChanged.bind(this),
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEvent":             this.openProgramFindForm.bind(this),
                "helpdoc_key":              "PROGRAM_CODE"
            },
            {
                "id":                       "location",
                "elementType":              "searchableinput",
                "displayLabelID":           "LOCATION_CODE",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly,
                "isRequired":               this.domain.riSetup.locationValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['location'],
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                255,
                "bindValue":                "location",
                "ngChangeEvent":            this.valueChanged.bind(this),
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEvent":             this.openLocationFindForm.bind(this),
                "ngBlurEvent":              this.locationCodeOrFactoryCodeChanged.bind(this),
                "helpdoc_key":              "LOCATION_CODE"
            },
            {
                "id":                      "partBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "partBuyer",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.partBuyerDrillDownOpen.bind(this),
                "helpdoc_key":             "BUYER"
            },
            {
                "id":                      "warehouse",
                "elementType":             "searchableinput",
                "displayLabelID":          "WAREHOUSE",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.warehouseValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['warehouse'],
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               8,
                "bindValue":               "warehouse",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":            this.openWarehouseFindForm.bind(this),
                "helpdoc_key":             "WAREHOUSE"
            },
            {
                "id":                      "issuingAgencyCode",
                "elementType":             "input",
                "displayLabelID":          "ISSUING_AGENCY_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "issuingAgencyCode",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "dateCreated",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "contractHeader",
                "elementType":             "input",
                "displayLabelID":          "PO_CONTRACT_HEADER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "contractHeader",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "dataSource":              this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "contractLineItem",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "drawingNumber",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "drawingRev",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_REVISION"
            },
            {
                "id":                      "supplierPartNumber",
                "elementType":             "input",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.supplierPartNumValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "supplierPartNumber",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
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
                "dataSource":              this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "priorityRating",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                       "manufacturer",
                "elementType":              "input",
                "displayLabelID":           "MANUFACTURER",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly,
                "isRequired":               this.domain.riSetup.manufactrValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['manufacturer'],
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                255,
                "bindValue":                "manufacturer",
                "ngChangeEvent":            this.manufacturerChanged.bind(this),
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isDrilldown":              true,
                "isAppliesToSiIconVisible": true,
                "drilldownClickEvent":      this.manufacturerDrillDownOpen.bind(this),
                "helpdoc_key":              "MANUFACTURER"

            },
            {
                "id":                      "salesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.salesOrdNumValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "salesOrderNumber",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.salesOrdLineNumValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEvent":           this.valueChanged.bind(this),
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
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.manProcessRefValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "mfgProcessRef",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "MANUFACTURING_PROCESS_REF"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "input",
                "displayLabelID":          "MANUFACTURER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.manPartNumValidate == 'V',
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "mfgPartNumber",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "MANUFACTURING_PART_NUMBER"
            },
            {
                "id":                      "customerNumber",
                "elementType":             "input",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "customerNumber",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.customerNumberDrillDownOpen.bind(this),
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                       "partFamily",
                "elementType":              "input",
                "displayLabelID":           "PART_FAMILY",
                "isVisible":                true,
                "isReadOnly":               true,
                "isRequired":               this.domain.riSetup.partFamilyValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['partFamily'],
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                255,
                "bindValue":                "partFamily",
                "ngChangeEvent":            this.valueChanged.bind(this),
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "helpdoc_key":              "PART_FAMILY"
            },
            {
                "id":                       "dateSourceInspDue",
                "elementType":              "input",
                "displayLabelID":           "DATE_SOURCE_INSPECTION_DUE",
                "isVisible":                true,
                "isReadOnly":               true,
                "isRequired":               false,
                "drawRedBorder":            false,
                "dataSource":               this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":                255,
                "bindValue":                "dateSourceInspDue",
                "ngChangeEvent":            this.valueChanged.bind(this),
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "helpdoc_key":              "DATE_DUE"
            },
            {
                "id":                      "whoResp",
                "elementType":             "searchableinput",
                "displayLabelID":          "ASSIGNED_TO",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "whoResp",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEvent":            this.openLoginIdForm.bind(this),
                "helpdoc_key":             "ASSIGNED_TO"
            },
            {
                "id":                      "modelNumber",
                "elementType":             "input",
                "displayLabelID":          "END_USE_PART_MODEL_NUM",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec,
                "maxlength":               255,
                "bindValue":               "modelNumber",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.modelNumberDrillDownOpen.bind(this),
                "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id":                      "inspRequired",
                "elementType":             "uicheckbox",
                "displayLabelID":          "INSPECTION_REQUIRED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "inspRequired",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false},
        ]);
        if (this.isFromRiUIConfig && this.riParametersDomain) {
            [ ...this.revisionView(), ...this.criticalView() ].forEach(element => {
                if (element) {
                    element.localizationService = this.riParametersDomain.localizationService;
                    element.labelEditEnabled = this.userData.isWebAdmin && !this.riParametersDomain.recordIsEdited;
                    element.dataSource = null;
                }
            });
        }
    }

    valueChanged() {
        this.domain.isIdentificationTabEdited = true;
        if (this.domain.modifiedRiIdentRec.riRecord
            && this.domain.modifiedRiIdentRec.riRecord.risn
            && this.domain.lockedSn != this.domain.modifiedRiIdentRec.riRecord.risn) {
            this.lockRiRecord(this.domain.modifiedRiIdentRec.riRecord.risn);
        }
        super.valueChanged();
        this.refreshDataSource.set(this.refreshDataSource() + 1);
    }

    manufacturerChanged () {
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.transactList) {
            this.domain.modifiedRiIdentRec.transactList.forEach(transact => {
                if (!transact.manufacturer || transact.manufacturer == this.savedManufacturer) {
                    transact.manufacturer = this.domain.modifiedRiIdentRec.riRecord.manufacturer;
                }
            });
        }
        this.savedManufacturer = this.domain.modifiedRiIdentRec.riRecord.manufacturer;
        this.valueChanged();
    }

    // find form section

    openLoginIdForm() {
        this.findFormLoaded.loginId = true;
        this.loginIdFindForm.loadComponent().then(element=>{
            element.showFindForm();
        })
    }
    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        if (rows && rows.length > 0) {
            this.domain.modifiedRiIdentRec.riRecord.whoResp = rows[0].loginId;
            this.valueChanged();
        }
    }

    openPartCriticalityFindForm() {
        this.findFormLoaded.tippartcriticalityfindform = true;
        this.partCriticalityCodeFindForm.loadComponent().then(element=>{
            element.showFindForm();
        })
    }

    partCriticalityFindFormGridClickOK(rowData: PartCriticalityFindFormEvent) {
        this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode = rowData[0].partCriticalityCode;
        this.domain.modifiedRiIdentRec.partCriticalityDesc = rowData[0].description;
        this.valueChanged();
    }

    openProjectFindForm() {
        this.findFormLoaded.tipprojectfindform = true;
        this.projectFindForm.loadComponent().then(element=>{
            element.showFindForm();
        })
    }
    projectFindFormGridClickOK(rowData: ProjectFindFormEvent) {
        this.domain.modifiedRiIdentRec.riRecord.wdsProject = rowData[0].project;
        this.domain.modifiedRiIdentRec.riRecord.wdsProjectDesc = rowData[0].projectDesc;
        this.domain.modifiedRiIdentRec.riRecord.contract = rowData[0].contract;
        this.domain.modifiedRiIdentRec.riRecord.priority = rowData[0].priorityRating;
        this.valueChanged();
    }

    getProjectData() {
        if (!isNullOrEmpty(this.domain.modifiedRiIdentRec.riRecord.wdsProject)) {
            let params: FindFormProjectListRequestDTO = {
                "project":      this.domain.modifiedRiIdentRec.riRecord.wdsProject,
                "businessUnit": this.userData.businessUnit
            };
            this.receivingInspectionIdentificationService.getProjectList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.projectList;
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
        this.findFormLoaded.tipcontractfindform = true;
        this.contractFindForm.loadComponent().then(element=>{
            element.showFindForm();
        });
    }
    contractFindFormGridClickOK(rowData: ContractFindFormEvent) {
        this.domain.modifiedRiIdentRec.riRecord.contract = rowData[0].contract;
        this.valueChanged();
    }

    openFactoryFindForm() {
        this.findFormLoaded.tipfactoryfindform = true;
        let useLocatioToFactoryRel: boolean = this.domain.riSetup.useLocationFactoryRel == 'T'
        this.factoryFindForm.loadComponent().then(element=>{
            element.showFindForm("RI", false, useLocatioToFactoryRel ? this.domain.modifiedRiIdentRec.riRecord.location : null);
        });
    }
    factoryFindFormGridClickOK(rowData: FactoryFindFormEvent) {
        this.domain.modifiedRiIdentRec.riRecord.factoryCode = rowData[0].factoryCode;
        this.locationCodeOrFactoryCodeChanged();
        this.valueChanged();
    }

    openProgramFindForm() {
        this.findFormLoaded.tipprogramfindform = true;
        let params = {};
        let riRecord: RiRecord = lodash.get(this, 'domain.modifiedRiIdentRec.riRecord');

        if (!isNullOrEmpty(riRecord)) {
            params = {
                "useProjectToProgram": riRecord.wdsProject ? this.domain.riSetup.useProjectToProgram : "F",
                "project":             riRecord.wdsProject ? riRecord.wdsProject : null
            };
        }

        this.programCodeFindForm.loadComponent().then(element=>{
            element.showFindForm(params);
        })
    }
    programFindFormGridClickOK(rowData: ProgramFindFormEvent) {
        this.domain.modifiedRiIdentRec.riRecord.programCode = rowData[0].programCode;
        this.valueChanged();
    }

    openWarehouseFindForm() {
        this.findFormLoaded.tipwarehousefindform = true;
        this.warehouseFindForm.loadComponent().then(element=>{
            element.showFindForm();
        })
    }
    warehouseFindFormGridClickOK(rowData: WarehouseFindFormEvent) {
        this.domain.modifiedRiIdentRec.riRecord.warehouse = rowData[0].warehouse;
        this.valueChanged();
    }

    openLocationFindForm() {
        this.findFormLoaded.tiplocationfindform = true;
        this.locationFindForm.loadComponent().then(element=>{
            element.showFindForm();
        })
    }
    locationFindFormGridClickOK(rowData: LocationFindFormEvent) {
        this.domain.modifiedRiIdentRec.riRecord.location = rowData[0].locateCode;
        this.locationCodeOrFactoryCodeChanged();
        this.valueChanged();
    }

    openPartGroupFindForm() {
        this.findFormLoaded.partgroup = true;
        this.partGroupFindForm.loadComponent().then(element=>{
            element.showFindForm();
        })
    }

    partGroupFindFormGridClickOK(selectedRow: PartGroupFindFormEvent) {
        if (selectedRow && selectedRow[0] && selectedRow[0].partGroup) {
            this.domain.modifiedRiIdentRec.riRecord.partGroup = selectedRow[0].partGroup;
            this.valueChanged();
        }
    }

    // Info Drill Down / Spy Glass

    whoModifiedDrillDownOpen() {
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.lang().REVISED_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.modifiedRiIdentRec.riRecord.whoModified,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    partNumberDrillDownOpen() {
        this.infoDrillDown.loadComponent()
        .then(element => {
            element.showInfoDrilldown(this.lang().PART_NUMBER, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER,
                drilldownValue: this.domain.modifiedRiIdentRec.riRecord.partNumber,
                businessUnit: this.userData.businessUnit
            });
        });
    }

    supplierDrillDownOpen() {
        this.infoDrillDown.loadComponent()
        .then(element => {
            element.showInfoDrilldown(this.lang().SUPPLIER, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER,
                drilldownValue: this.domain.modifiedRiIdentRec.riRecord.supplier,
                businessUnit: this.userData.businessUnit
            });
        });
    }

    commRefNumDrillDownOpen() {
        this.infoDrillDown.loadComponent()
        .then(element => {
            element.showInfoDrilldown(this.lang().COMMODITY_CODE, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.COMMODITY,
                drilldownValue: this.domain.modifiedRiIdentRec.riRecord.commRefNum,
                businessUnit: this.userData.businessUnit
            });
        });
    }

    startedByDrillDownOpen() {
        this.infoDrillDown.loadComponent()
        .then(element => {
            element.showInfoDrilldown(this.lang().STARTED_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.domain.modifiedRiIdentRec.riRecord.startedBy,
                businessUnit: this.userData.businessUnit
            });
        });
    }

    partBuyerDrillDownOpen() {
        this.infoDrillDown.loadComponent()
        .then(element => {
            element.showInfoDrilldown(this.lang().BUYER, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.BUYER,
                drilldownValue: this.domain.modifiedRiIdentRec.riRecord.partBuyer,
                businessUnit: this.userData.businessUnit
            });
        });
    }

    manufacturerDrillDownOpen() {
        this.infoDrillDown.loadComponent()
        .then(element => {
            element.showInfoDrilldown(this.lang().MANUFACTURER, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.MANUFACTURER,
                drilldownValue: this.domain.modifiedRiIdentRec.riRecord.manufacturer,
                businessUnit: this.userData.businessUnit
            });
        });
    }

    customerNumberDrillDownOpen() {
        this.infoDrillDown.loadComponent()
        .then(element => {
            element.showInfoDrilldown(this.lang().CUSTOMER, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.CUSTOMER,
                drilldownValue: this.domain.modifiedRiIdentRec.riRecord.customerNumber,
                businessUnit: this.userData.businessUnit
            });
        });
    }

    modelNumberDrillDownOpen() {
        if (this.domain.modifiedRiIdentRec.modelNumber == null) {
            return;
        }
        let params: FindFormModelNumberRequestDTO = {
            "modelNumber":  this.domain.modifiedRiIdentRec.modelNumber,
            "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit
        };
        this.receivingInspectionIdentificationService.getModelNumberInfo(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.modelNumberInfoForm.loadComponent().then(element=>{
                    element.showModelNumberInfoForm(data);
                })
            }
        });
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.domain.modifiedRiIdentRec.riRecord.businessUnit,
                "drilldownType":   type
            };
            this.findFormLoaded.tipinfodrilldownform = true;

            this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.lang().CUSTOMER, params);
            });
        }
    }

    // Other modals

    openAddOrRemoveSerialModal() {
        if (this.domain.modifiedRiIdentRec.riRecord.lotQty != this.domain.modifiedRiIdentRec.riRecord.qtyOpen) {
            this.warningMessage = this.lang().TRACEABILITY_CANNOT_BE_ADDED_AFTER_RI_DISPOSITIONS;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.lockRiRecord(this.domain.modifiedRiIdentRec.riRecord.risn).then(data => {
                if (this.domain.lockedSn == this.domain.modifiedRiIdentRec.riRecord.risn && !this.domain.lockedByOther) {
                    this.openModalBasedOnTraceableElement();
                } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    openModalBasedOnTraceableElement() {
        let uniqueTraceableElementList = this.getUniqueTraceableElementList();
        if (uniqueTraceableElementList.length > 0) {
            this.takeConfirmationToOpenTraceableElementSelectModal().then(confirm => {
                if (confirm) {
                    this.findFormLoaded.riserialnumbermodal = true;
                    this.findFormLoaded.riTraceableElementSelectModal = true;
                    this.domain.traceableElementSelectModal.loadComponent().then(element => {
                        element.openTraceableElementSelectModal(this, uniqueTraceableElementList);
                    });
                } else {
                    this.unlockRecord(this.domain.lockedSn);
                }
            });
        } else {
            this.findFormLoaded.riserialnumbermodal = true;
            this.riSerialNumberModal.loadComponent().then(element => {
                element.openRISerialNumberModal();
            })
        }
    }

    cancelSerialModal() {
        this.unlockRecord(this.domain.lockedSn);
        this.riSerialNumberModal.unloadComponent();
        this.findFormLoaded.riTraceableElementSelectModal = false;
        this.findFormLoaded.riserialnumbermodal = false;
    }

    updateSerialList(data) {
        this.transactList = lodash.cloneDeep(data);

        this.saveRITransactList(true, true).then(res => {
            if (res["yes"]) {
                this.reinspectRecord();
            }
            this.domain.modifiedRiIdentRec.transactList = res["transactList"];
            this.domain.modifiedRiIdentRec.riRecord.isSerialized = (data.length) ? 'T' : 'F';
            this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (data.length) ? 'T' : 'F';

            this.riSerialNumberModal.unloadComponent();
            this.findFormLoaded.riTraceableElementSelectModal = false;
            this.findFormLoaded.riserialnumbermodal = false;
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                this.riSerialNumberModal.unloadComponent();
                this.findFormLoaded.riTraceableElementSelectModal = false;
                this.findFormLoaded.riserialnumbermodal = false;
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.reinspectRecord();
            }
        });
    }

    reinspectRecord() {
        this.domain.modifiedRiIdentRec.riRecord.reinspect = 'T';
        this.criticalView().forEach(obj => {
            if (obj.bindValue == 'reinspect') obj.isReadOnly = true;
        });
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView());
    }

    openRITraceabilityModal() {
        if (this.domain.modifiedRiIdentRec.riRecord.lotQty != this.domain.modifiedRiIdentRec.riRecord.qtyOpen) {
            this.warningMessage = this.lang().TRACEABILITY_CANNOT_BE_ADDED_AFTER_RI_DISPOSITIONS;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.lockRiRecord(this.domain.modifiedRiIdentRec.riRecord.risn).then(data => {
                if (this.domain.lockedSn == this.domain.modifiedRiIdentRec.riRecord.risn && !this.domain.lockedByOther) {
                    this.findFormLoaded.ritraceabilitymodal = true;
                    setTimeout(() => {
                        this.riTraceabilityModal.loadComponent().then(element => {
                            element.openRITraceabilityModal(false, this.domain);
                        })
                    }, 0);
                } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    cancelTraceableModal() {
        this.unlockRecord(this.domain.lockedSn);
        this.riTraceabilityModal.unloadComponent();
    }

    /**
     * Determines if user can add or remove traceability data.
     * FIXED: Previous implementation had catch-22 logic requiring existing transaction data
     * to add transaction data, and incorrectly checked 'isSerialized' instead of traceability.
     * Simplified to match canAddOrRemoveSerial() - allows adding first traceability entry
     * when "Traceable Source Inspection" checkbox is checked.
     */
    canAddOrRemoveTraceability() {
      return (!this.domain.isScreenReadOnly &&
              !this.domain.lockedByOther &&
              this.domain.modifiedRiIdentRec.riRecord &&
              this.domain.modifiedRiIdentRec.riRecord.inspStatus != "W" &&
              this.domain.currentSelectedRI.inspStatus != "C");
    }

    canAddOrRemoveSerial() {
        return !this.domain.isScreenReadOnly && !this.domain.lockedByOther && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspStatus != "W" && this.domain.currentSelectedRI.inspStatus != "C" ;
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
            this.receivingInspectionIdentificationService.getSupplierName(params).subscribe(data => {
                this.domain.modifiedRiIdentRec.riRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.domain.modifiedRiIdentRec.riRecord.siteCodeList && this.domain.modifiedRiIdentRec.riRecord.siteCode && this.domain.modifiedRiIdentRec.riRecord.siteCodeList.indexOf(this.domain.modifiedRiIdentRec.riRecord.siteCode) < 0) {
                    this.domain.modifiedRiIdentRec.riRecord.siteCode = "";
                }
                this.domain.modifiedRiIdentRec.riRecord.siteCodeList.sort();
                this.refreshDataSource.set(this.refreshDataSource() + 1);
            });
        }
    }

    // Old viewAuditTrail method - Commented out as new generic tip-audit-trail component is now used via history icon
    // viewAuditTrail() {
    //     if (this.domain.modifiedRiIdentRec.riRecord) {
    //         let params: RiAuditTrailModalParams = {
    //             "risn":         this.domain.modifiedRiIdentRec.riRecord.risn,
    //             "receiverNum":  this.domain.modifiedRiIdentRec.riRecord.receiverNum,
    //             "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit,
    //             "isTraceControlled": this.isTraceControlled(),
    //             "riSetup": this.domain.riSetup
    //         };
    //         this.findFormLoaded.riaudittrailmodal = true;
    //         this.riAuditTrail.loadComponent().then(element=>{
    //             element.openRiAuditTrailModal(params);
    //         })
    //     }
    // }

    setScreenViewOnly() {
        this.isFieldsReadOnly = true;
        let combinedArrayOfAllSection = [ this.RIDrawerView(), this.criticalView(), this.revisionView() ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    handlePartCriticalityCodeUpdate () {
        this.valueChanged();
        if (this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode) {
            let params = {
                "partCriticalityCode": this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode,
                "description":         null,
                "businessUnit":        this.domain.modifiedRiIdentRec.riRecord.businessUnit
            };
            this.receivingInspectionIdentificationService.findPartCriticality(params, true).subscribe(data => {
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

    isRequiredFieldBasedOnValidationTypeAndAppliesToSI(validationTypeName, appliesToSiName) {
        // In UI Config there is no RI record (no inspOrigin), so reflect the configured validation directly to show the asterisk/red border.
        if (this.isFromRiUIConfig) {
            return this.domain.riSetup[validationTypeName] == 'V';
        }
        let inspOrigin = lodash.get(this, 'domain.modifiedRiIdentRec.riRecord.inspOrigin');
        return this.domain.riSetup[validationTypeName] == 'V'
            && (inspOrigin == 'R' || (inspOrigin == 'S' && this.domain.riSetup[appliesToSiName] == 'T'));
    }

    setIdentificationToEditMode() {
        this.initializeRiIdentificationFields().then(() => {
            this.valueChanged();
        });
    }

    locationCodeOrFactoryCodeChanged() {
        this.hasRelLocationCodeWithFactoryCode(this.domain.modifiedRiIdentRec.riRecord.factoryCode, this.domain.modifiedRiIdentRec.riRecord.location).then((hasRelation) => {
            if (!hasRelation) {
                this.domain.modifiedRiIdentRec.riRecord.factoryCode = "";
                let warningMessage = this.getVariMessage("FACTORY_INVALID_AGAINST_LOCATION");
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        })
    }

}


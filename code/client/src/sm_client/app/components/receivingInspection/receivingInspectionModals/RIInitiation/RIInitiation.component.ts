'use strict';
import { AfterViewInit, ChangeDetectionStrategy, Component, effect, ElementRef, OnDestroy, OnInit, output, signal, viewChild } from "@angular/core";
import { Router } from '@angular/router';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import $log from 'hlog';
import lodash from 'lodash';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { dateToFrmtDate, dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { FactoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { ReceivingInspectionProcessDomain } from '../../receivingInspectionProcess.domain';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import { RiAssociatedSubTierSuppliersListing } from '../riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing.component';
import { RIInitiationService } from './RIInitiation.service';
import { RiTransactDTO } from 'src/sm_client/app/common/dataservice/dto/riTransactDTO.model';
import { RISerialNumber } from '../RISerialNumber/RISerialNumber.component';
import { map } from 'rxjs/operators';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { RiRecord } from 'src/sm_client/app/common/dataservice/domain/riRecord.model';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { RICriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaRequestDTO.model';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { ItemMasterDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterDTO.model';
import { RiTransact } from 'src/sm_client/app/common/dataservice/domain/riTransact.model';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'ri-initiation-modal',
    templateUrl: './RIInitiation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipUiSortableComponent,
        TipQaUiSignalComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        ManufacturerFindFormComponent,
        TipInfoDrilldownComponent,
        RiAssociatedSubTierSuppliersListing,
        RISerialNumber,
        ProgramFindFormComponent,
        ProjectFindFormComponent,
        TipTrueFalseValueDirective
    ]
})
export class RIInitiation extends  ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    okfunction = output<void>();
    RIInitiationClickCancel = output<void>();
    parentScope: RIInitiation;
    modalHeader: string;
    headerList:any;
    inspectionTypeList: any;
    savedManufacturer:string;
    inspectionParams: any = {};
    okOrCancelClickedInInitiationModal: boolean;
    sortableOptionsCriticalView: TipUiSortableOptions;
    override criticalView = signal<TipQaUiElement[]>([]);
    receiving: boolean;
    transactList: RiTransactDTO[];
    isFieldsReadOnly:boolean;
    oldIitype:string;
    oldIiType: string;
    originalTransactList: RiTransactDTO[];
    defaultInspectionTypeSet: boolean;
    itemMasterData: ItemMasterDTO;
    refreshDataSource = signal<number>(0);

    riinitiationmodal = viewChild.required<ElementRef>('riinitiationmodal');

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFindFormSignal = viewChild(LocationFindFormComponent);

    manufacturerFindFormComponent = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    manufacturerFindFormComponentSignal = viewChild(ManufacturerFindFormComponent);

    factoryFindFormComponent = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    factoryFindFormComponentSignal = viewChild(FactoryFindFormComponent);

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    infoDrillDownSignal = viewChild(TipInfoDrilldownComponent);

    subTierModal: LazyLoadedChildHelper<RiAssociatedSubTierSuppliersListing> = new LazyLoadedChildHelper();
    subTierModalSignal = viewChild(RiAssociatedSubTierSuppliersListing);

    riSerialNumberModal = new LazyLoadedChildHelper<RISerialNumber>();
    riSerialNumberModalSignal = viewChild(RISerialNumber);

    programCodeFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    programCodeFindFormSignal = viewChild(ProgramFindFormComponent);

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormSignal = viewChild(ProjectFindFormComponent);

    constructor(public riInitiationService: RIInitiationService, public domain: ReceivingInspectionProcessDomain, public receivingInspectionService:ReceivingInspectionService, public notificationService: NotificationService, public tipSharedService: TipSharedService, public navigationService: NavigationService, router: Router ) {
        super("RIInitiation", receivingInspectionService, domain, notificationService, tipSharedService, true, router);

        effect(() => {
            const element = this.locationFindFormSignal();
            if (element) {
                this.locationFindForm.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.manufacturerFindFormComponentSignal();
            if (element) {
                this.manufacturerFindFormComponent.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.factoryFindFormComponentSignal();
            if (element) {
                this.factoryFindFormComponent.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.infoDrillDownSignal();
            if (element) {
                this.infoDrillDown.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.subTierModalSignal();
            if (element) {
                this.subTierModal.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.riSerialNumberModalSignal();
            if (element) {
                this.riSerialNumberModal.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.programCodeFindFormSignal();
            if (element) {
                this.programCodeFindForm.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.projectFindFormSignal();
            if (element) {
                this.projectFindForm.componentSetter(element);
            }
        });

    }
    ngOnInit(): void {
        super.onInit();
        this.parentScope = this;
        this.modalHeader = '';
        this.headerList = {
            'F': 'FIRST_ARTICLE_INSPECTION_REQUIRED',
            'L': 'STANDARD_LOT_INSPECTION',
            'P': 'PERIODIC_INSPECTION',
            'E': 'ENGINEERING_INSPECTION',
        };
        let self = this;
        this.inspectionTypeList = [ 'F', 'L', 'P', 'E' ];
        this.savedManufacturer = null;

        this.subscribeToEventQueueService(this.domain, "RECEIVING_INSPECTION_INITIALIZE_LAYOUT", () => {
            self.getDefaultUIConfig();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(self.criticalView());
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

     ngAfterViewInit(): void {
     }

    clickOK() {
        let promises: Promise<void>[] = [this.validateTraceability()];
        this.reinspectionConfirmed = false;
        if (this.savedManufacturer != this.inspectionParams.manufacturer) {
            promises.push(this.manufacturerChanged());
        }
        Promise.all(promises).then(() => {
            this.validateInspectionAndIdentificationParameters("InspectionParam");
        });
    }

    // Supplier validation only
    validateSupplierOnInitiateAttempt(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            const validationStep = "Initiate";
            const params: RICriteriaRequestDTO = {
                "businessUnit":             this.domain.modifiedRiIdentRec.riRecord.businessUnit,
                "risn":                     this.domain.modifiedRiIdentRec.riRecord.risn,
                "userAcceptedWarnings":     this.domain.modifiedRiIdentRec.userAcceptedWarnings,
                "validateRiIdentification": false,
                "validationStep":           validationStep
            };

            this.riInitiationService.validateInitialization(params).subscribe({
                next: (data) => {
                    if (data.message) {
                        // Handle supplier validation response directly
                        this.handleSupplierValidationResponse(data.message, resolve);
                    } else {
                        resolve(true); // Validation passed successfully
                    }
                },
                error: (error) => {
                    $log.info('Supplier validation API error:', error);
                    resolve(false); // API error - treat as validation failure
                }
            });
        });
    }

    // Handle supplier validation response with user interaction
    private handleSupplierValidationResponse(message: string, resolve: (value: boolean) => void): void {
        let errors;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            // Hard error - show message and resolve false
            const warningMessage = this.getVariMessage(message)
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                resolve(false);
            });
            return;
        }

        // Should only have one validation result for supplier step
        const fieldKey = Object.keys(errors)[0]; // supplier status key like "U"
        const validationType = errors[fieldKey][0]; // "L", "V", or "N"
        const messageKey = errors[fieldKey][1]; // Message key like "SUPPLIER_STATUS_WARN"

        if (validationType === 'V' || validationType === 'N') {
            // Hard validation error - user cannot continue
            const errorMessage = this.getVariMessage(messageKey);
            this.tipSharedService.messageDialogBoxService.show(errorMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                resolve(false);
            });
        } else {
            // Warning (type "L") - user can accept and continue
            // server sends "The Supplier MRP Status is currently A/U/D."
            // add DO_YOU_WISH_TO_CONTINUE
            const warningMessage = this.getVariMessage(messageKey) + " " + this.getVariMessage("DO_YOU_WISH_TO_CONTINUE");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                    // User accepted warning, continue.
                    // but do not add to accepted list as this has to be validated again when saving Identification data.
                    // https://tfs.deltek.com/tfs/Deltek/TIP/_workitems/edit/2387812#2369090
                    resolve(true);
                } else {
                    // User declined - cannot continue
                    resolve(false);
                }
            });
        }
    }

    // Helper method: Build modal validation parameters
    private buildInspectionParamAndIdentificationValidationParams(validationStep: "InspectionParam" | "Identification"): RICriteriaRequestDTO {
        const isValidatingIdentification = validationStep === "Identification";
        let serialList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
        serialList.forEach(item => {
            item.dateTransact = dateToFrmtDateDetailed(item.dateTransact);
            item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
        });

        let params: RICriteriaRequestDTO = {
            "serialList":               serialList,
            "risn":                     this.domain.modifiedRiIdentRec.riRecord.risn,
            "businessUnit":             this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            "userAcceptedWarnings":     this.domain.modifiedRiIdentRec.userAcceptedWarnings,
            "validateRiIdentification": isValidatingIdentification,
            "validationStep":           validationStep
        };

        return {
            ...params,
            ...this.inspectParamsForValidation(
                    isValidatingIdentification ? this.domain.modifiedRiIdentRec.riRecord : this.inspectionParams,
                    isValidatingIdentification
                )
        };
    }

    // "Set Inspection Parameters" modal and "Inspection" tab data validation
    validateInspectionAndIdentificationParameters(validationStep: "InspectionParam" | "Identification"): void {
        this.performNextStep = null;
        this.domain.initiationData = lodash.cloneDeep(this.inspectionParams);
        const params = this.buildInspectionParamAndIdentificationValidationParams(validationStep);
        const serialList = params.serialList;

        this.riInitiationService.validateInitialization(params).subscribe(data => {
            this.domain.isInitiationStarted = true;
            if (data.message) {
                this.domain.suffixFocusId = 'Initiation';
                this.valueChanged();
                this.handleValidationErrors(data.message, false, true);
            } else{
                this. domain.dispatchEvent("UPDATE_IDENTIFICATION_FIELDS");
                 if (this.domain.isInitiationCompleting) {
                this.performNextStep = this.saveInitializationData;
                this.saveInitializationData();
                } else {
                this.valueChanged();
                this.handleSnSaveAndCriteriaLoad(serialList);
                }
            }   
        });
    }

    private handleSnSaveAndCriteriaLoad(serialList: RiTransact[]): void {
        // Check if we have any transact data (serial numbers OR traceability) that needs to be saved before criteria loading
        const hasTransactData = serialList && serialList.length > 0;
        if (hasTransactData) {
            // Save serials with full error handling, then proceed if successful
            this.saveSerialNumbersWithErrorHandling(serialList).then(() => {
                this.checkSkipLotAndLoadCriteria();
            }).catch(() => {
                // If save failed or warnings rejected, stay in modal
                console.log("❌ [Initiation] Serial save failed/rejected, staying in modal");
            });
        } else {
            // No serials to save, check skip lot then proceed directly
            this.checkSkipLotAndLoadCriteria();
        }
    }

    saveInitializationData(): void {
        this.userAcceptedWarnings = this.domain.modifiedRiIdentRec.userAcceptedWarnings;
        this.transactList = this.domain.modifiedRiIdentRec.transactList;
        let hasSerialNumber = this.transactList.filter(item => item.beginningSn).length > 0;
        this.transactList.forEach(item => {
            if (item.shelfLifeExpire != null) {
                item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
            }
        });
        this.domain.integrationPromptShown = false;

        // Set the record to non-edited state BEFORE saving to prevent valueChanged from setting it back to true
        this.domain.recordIsEdited = false;

        this.saveRITransactList(hasSerialNumber, true, true).then((res:any) => {
            if (res.yes) {
                this.reinspectRecord();
            }
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.initiationRecordsSavedLocally = false;
            this.okOrCancelClickedInInitiationModal = true;
            this.domain.modifiedRiIdentRec.riRecord.inspRequired = this.domain.requireRiInspection === "T" ? "T" : "F";

            // Update record status to "S" (Started) from "W" (Waiting)
            if (this.domain.modifiedRiIdentRec.riRecord.inspStatus === "W") {
                this.domain.modifiedRiIdentRec.riRecord.inspStatus = "S";

                // Keep fields editable after successful save
                this.domain.isScreenReadOnly = false;

                // For all types, there should be no pending changes
                this.domain.recordIsEdited = false;
            }

            this.updateRiRecordLocally(res.transactList, hasSerialNumber);
            this.saveRiRecord().then(() => {
                // This will trigger navigation to criteria tab through parent component
                this.okfunction.emit(undefined);
            });
        });
    }

    /**
     * Saves transact data (serial numbers and traceability) with full error handling before criteria loading.
     * This preserves the same validation and error handling semantics as saveInitializationData
     * but only saves the transact/serial data without changing record status.
     */
    private saveSerialNumbersWithErrorHandling(serialList: RiTransact[]): Promise<void> {
        return new Promise((resolve, reject) => {
            // CRITICAL: Set this.transactList before calling saveRITransactList
            // because saveRITransactList() uses this.transactList internally
            this.transactList = lodash.cloneDeep(serialList);
            let hasSerialNumber = serialList?.filter(item => item.beginningSn).length > 0;
            let hasTransactData = serialList && serialList.length > 0;

            if (hasTransactData) {
                // Format dates for server (same as saveInitializationData)
                this.transactList.forEach(item => {
                    if (item.shelfLifeExpire != null) {
                        item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
                    }
                });

                // Save transact data with validation - same params as saveInitializationData
                this.saveRITransactList(hasSerialNumber, true, true).then((res:any) => {
                    // Handle reinspection case (same as saveInitializationData)
                    if (res.yes) {
                        this.reinspectRecord();
                    }

                    // Update the transact list with server response
                    this.domain.modifiedRiIdentRec.transactList = res.transactList;
                    this.domain.initiationRecordsSavedLocally = false;
                    // TFS 2671218 (feature-flagged): the lot/trace rows were just persisted to the
                    // server but the riIdentRec cache snapshot still reflects the pre-initiation
                    // state. Invalidate it so the Results tab (and Modify Key Data) re-fetch the
                    // fresh record that now contains the persisted RI_TRANSACT lot rows. Disabled →
                    // original behavior (cache not invalidated here).
                    if (this.notificationService?.featureFlagService?.isEnabled(FeatureFlagKeys.RI_LOT_TRACE_PRESERVE_ON_NAV)) {
                        this.domain.riIdentRecCacheInvalidated = true;
                    }

                    resolve();
                }).catch((error) => {
                    // Save failed - user saw error dialog, reject to keep modal open
                    console.log("❌ [Initiation] Transact data save failed:", {
                        error: error,
                        timestamp: new Date().toISOString()
                    });
                    reject(error);
                });
            } else {
                // No transact data to save
                console.log("ℹ️ [Initiation] No transact data to save, proceeding directly to criteria loading");
                resolve();
            }
        });
    }

    hideModal() {
        hideModal(this.riinitiationmodal().nativeElement);
    }

    clickCancel() {
        this.domain.riAssociatedSubTierSuppliersGridData.set([]);
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsCriticalView = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView().map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            //TODO: this function is called from here but declared in Indentification
                            //self.updateRIIdentification(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        if (this.userData.isWebAdmin == false) {
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
        }
    }

    initializeUILayout(immediate = false) {
        let promise:any = null;
        if (this.objectIsEmpty(this.domain.modifiedRiIdentRec) && !this.objectIsEmpty(this.domain.currentSelectedRI)) {
            let params: any = {};
            params.risn = this.domain.currentSelectedRI.risn;
            params.businessUnit = this.userData.businessUnit;
            promise = this.riInitiationService.getRIIdent(params).subscribe(result => {
                let data: any = result;
                $log.info("getRIIdent results: ", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.riRecord.dateInsp = data.riRecord.dateInsp ? new Date(data.riRecord.dateInsp) : null;
                    this.domain.riIdentRec = data;
                    if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                        this.domain.riIdentRec.calculatedShelfLifeExpirationDate = dateToFrmtDateDetailed(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                    }
                    this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
                    this.initializeUILayout(true);
                }
                this.refreshDataSource.set(this.refreshDataSource() + 1);
            });
        }
        if (promise) {
            promise.then( () => {
                this.setInspectParams();
                this.updateSiteCode();
                this.getDefaultUIConfig();
                this.initUISortingOptions();
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView());
                if (immediate) {
                    this.defaultInspectionTypeSet = true;
                    this.setDefaultInspectionType();
                } else {
                 setTimeout(() => {
                        if (!this.defaultInspectionTypeSet) {
                            this.defaultInspectionTypeSet = true;
                            this.setDefaultInspectionType();
                        }
                        this.refreshDataSource.set(this.refreshDataSource() + 1);
                    }, 100);
                }
                this.originalTransactList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
                this.refreshDataSource.set(this.refreshDataSource() + 1);
            });
        } else {
            this.setInspectParams();
            this.updateSiteCode();
            this.getDefaultUIConfig();
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView());
            if (immediate) {
                this.defaultInspectionTypeSet = true;
                this.setDefaultInspectionType();
            } else {
                setTimeout(() => {
                    if (!this.defaultInspectionTypeSet) {
                        this.defaultInspectionTypeSet = true;
                        this.setDefaultInspectionType();
                    }
                    this.refreshDataSource.set(this.refreshDataSource() + 1);
                }, 100);
            }
            this.originalTransactList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        }
    }

    getMaster() {
        let params: any = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        params.use = "S";
        this.riInitiationService.getRiMaster(params).subscribe( data => {
            $log.info("getMaster response: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                $log.error(this.warningMessage);
            } else {
                this.domain.skipMaster = data.riMaster;
            }
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        });
    }

    checkInspectType() {
        let deferred = $.Deferred();

        let months = this.domain.riSetup.newFaiMonthsNoReceipts;
        let proms:any[] = [];

        let doReactivate = false;
        let reactivateReason = '';
        let completeFai = null;

        // get list of fai
        let riFaiList:any[] = [];
        let params: any = {
            "businessUnit":              this.domain.currentSelectedRI.businessUnit ? this.domain.currentSelectedRI.businessUnit : this.userData.businessUnit,
            "partNumber":                this.domain.currentSelectedRI.partNumber,
            "partRevision":              this.domain.riSetup.ignorePartRev != 'T' ? this.domain.currentSelectedRI.partRevision : null,
            "vnumber":                   this.domain.currentSelectedRI.supplier,
            "siteCode":                  this.domain.currentSelectedRI.siteCode,
            "manufacturer":              this.domain.currentSelectedRI.manufacturer,
            "includeMbu":                this.userData?.businessUnitObj?.controlInspectionsAtMbu == 'T',
            "filterWithFirstRcptKeyRel": true
        };
        let faiPromise = firstValueFrom(this.angularDataService.queryRiFai(params).pipe(map(response => response.body))).then( result => {
            riFaiList = result.riFaiList;
            let first = true;
            for (let fai of riFaiList) {
                if (first) {
                    doReactivate = fai.faiComplete == 'T' && fai.forceFiOnNextR == 'T';
                    reactivateReason = fai.reasonForReactivation;
                    first = false;
                }
                if (fai.faiComplete == 'T') {
                    completeFai = fai;
                    break;
                }
            }
        });
        proms.push(faiPromise);

        let hasReg = false;
        let regPromise = null;
        let refDate = null;
        if (months) {
            let milliMonth = 2628028800; //(1000 * 60 * 60 * 24 * 30.417)
            let now = new Date().getTime();
            refDate = new Date(now - (milliMonth * this.domain.riSetup.newFaiMonthsNoReceipts));
            $log.info("refDate: ", refDate);

            params.dateCompleted = dateToFrmtDateDetailed(refDate);
            regPromise = this.riInitiationService.riRecordsinRange(params).subscribe( result => {
                hasReg = result.success;
            });
            proms.push(regPromise);
        }

        let result: any = {};
        Promise.all(proms).then( () => {
            result.riFaiList = riFaiList;
            result.hasReg = hasReg;
            result.doReactivate = doReactivate;
            result.reactivateReason = reactivateReason ? reactivateReason : '';
            result.completeFai = completeFai;
            result.refDate = refDate;

            deferred.resolve(result);
        });

        return deferred.promise();
    }

    checkIfFirstReceipt() {
        if (this.domain.riSetup.firstReceipt == 'T') {
            let params: any = {};
            params.risn = this.domain.currentSelectedRI.risn;
            params.businessUnit = this.userData.businessUnit;
            params.use = "F";
            return this.riInitiationService.getRiMaster(params).subscribe( data => {
                $log.info("getMaster response: ", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    $log.error(this.warningMessage);
                } else {
                    if (!data.riMaster && this.domain.riSetup.forceFiIfFirst == 'T') {
                        if (!this.isSourceInspRecord()) {
                            this.inspectionParams.iitype = 'F';
                            this.oldIitype = 'F';
                        }
                        this.setIITypeRO();
                    }
                }
            });
        } else {
            return new Promise((resolve, reject) => {
                resolve({});
            });
        }
    }

    setDefaultInspectionType () {
        let self = this;
        if (!this.isSourceInspRecord()) {
            self.oldIiType = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
            self.inspectionParams.iitype = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
        } else {
            self.inspectionParams.iitype = 'O';
        }
        self.inspectionParams.faiIncomplete = 'F';
        if (self.criticalView()) {
            self.criticalView().forEach(obj => {
                if (obj.bindValue == 'iitype') obj.isReadOnly = false;
            });
        }
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(self.criticalView());
        let params1 = {
            "businessUnit": self.domain.modifiedRiIdentRec?.riRecord?.businessUnit || self.domain.currentSelectedRI.businessUnit || self.userData.businessUnit,
            "partNumber":   self.domain.modifiedRiIdentRec?.riRecord?.partNumber || self.domain.currentSelectedRI.partNumber
        };
        firstValueFrom(self.riInitiationService.getItemMaster(params1)).then(result => result).then(data1 => {
            this.itemMasterData = data1.itemMaster;
            if (data1.message) {
                self.tipSharedService.messageDialogBoxService.show(data1.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (self.domain.riSetup.deactivateFaiForCots == 'T' && data1.itemMaster.cotsItem == 'T' && !this.isSourceInspRecord()) {
                self.inspectionParams.iitype = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
            } else if (self.domain.riSetup.activateFirstArticle == 'T' && !this.isSourceInspRecord()) {
                // We are using first article inspections
                self.checkInspectType().then( chkData => {
                    let dateCompleted = null;
                    if (chkData.completeFai?.dateCompleted) {
                        dateCompleted = new Date(chkData.completeFai.dateCompleted);
                    }
                    self.inspectionParams.faiIncomplete = (listNullOrEmpty(chkData.riFaiList) || chkData.completeFai) ? 'F' : 'T';
                    if (chkData.completeFai && chkData.refDate && dateCompleted && dateCompleted < chkData.refDate && !chkData.hasReg) {
                        self.inspectionParams.iitype = 'F';
                        self.initialFaiMessage('FAI_EXPIRED');
                    } else if (!chkData.completeFai) {
                        self.inspectionParams.iitype = 'F';
                        self.initialFaiMessage('FAI_NOT_ON_FILE');
                    } else if (chkData.doReactivate) {
                        let line1 = self.getVariMessage('REACTIVATED_FAI_1');
                        let line2 = self.getVariMessage('REACTIVATED_FAI_2').replace('%1%', chkData.reactivateReason);
                        let line3 = self.getVariMessage('REACTIVATED_FAI_3');
                        self.tipSharedService.messageDialogBoxService.show(`${line1}\n\n${line2}\n\n${line3}`, self.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL).then(choice => {
                            if (choice == self.enums.MESSAGE_DIALOG_BOX.YES) {
                                self.inspectionParams.iitype = 'F';
                            } else if (choice == self.enums.MESSAGE_DIALOG_BOX.NO) {
                                self.inspectionParams.iitype = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
                            } else if (choice == self.enums.MESSAGE_DIALOG_BOX.CANCEL) {
                                self.cancelChanges();
                                ($(this.riinitiationmodal().nativeElement) as any).modal('hide');
                            }
                            self.modalHeader = self.lang()[self.headerList[self.inspectionParams.iitype]];
                        });
                    }
                    self.modalHeader = self.lang()[self.headerList[self.inspectionParams.iitype]];
                });
                self.inspectionParams.iitype = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
            } else {
                if (!this.isSourceInspRecord()) {
                    self.inspectionParams.iitype = self.domain.riSetup.inspTypeDflt ? self.domain.riSetup.inspTypeDflt : 'L';
                }
                self.modalHeader = self.lang()[self.headerList[self.inspectionParams.iitype]];
            }
        });
        // });
        self.modalHeader = self.lang()[self.headerList[self.inspectionParams.iitype]];
    }

    setInspectParams() {
        if (!objectIsEmpty(this.domain.currentSelectedRI)) {
            this.inspectionParams = {
                "partRevision":  this.domain.currentSelectedRI.partRevision,
                "manufacturer":  this.domain.currentSelectedRI.manufacturer,
                "factoryCode":   this.domain.currentSelectedRI.factoryCode,
                "location":      this.domain.currentSelectedRI.location,
                "supplier":      this.domain.currentSelectedRI.supplier,
                "siteCode":      this.domain.currentSelectedRI.siteCode,
                "iitype":        this.domain.currentSelectedRI.iitype ? this.domain.currentSelectedRI.iitype : (this.domain.riSetup.inspTypeDflt ? this.domain.riSetup.inspTypeDflt : 'L'),
                "reinspect":     this.domain.currentSelectedRI.reinspect,
                "faiIncomplete": 'F',
                "programCode":   this.domain.currentSelectedRI.programCode,
                "wdsProject":    this.domain.currentSelectedRI.wdsProject,
                "partGroup":     this.domain.currentSelectedRI.partGroup,
            };
            this.savedManufacturer = this.domain.currentSelectedRI.manufacturer;
            this.oldIitype = this.inspectionParams.iitype;
            this.modalHeader = this.lang()[this.headerList[this.inspectionParams.iitype]];
        }
    }

    manufacturerChanged () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "manufacturer": this.inspectionParams.manufacturer
        };
        return firstValueFrom(this.riInitiationService.getManufacturer(params, true)).then(result => result).then(data => {
            let manufacturer = this.inspectionParams.manufacturer;
            let manufacturerDesc = null;
            if (data.manufacturer) {
                manufacturer = data.manufacturer.manufacturer;
                manufacturerDesc = data.manufacturer.manufacturerDesc;
            }
            if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.transactList) {
                this.domain.modifiedRiIdentRec.transactList.forEach(transact => {
                    if (!transact.manufacturer || transact.manufacturer == this.savedManufacturer) {
                        transact.manufacturer = manufacturer;
                        transact.manufacturerDesc = manufacturerDesc;
                    }
                });
            }
            this.savedManufacturer = manufacturer;
        });
    }

    updateSerialList(data) {
        this.transactList = lodash.cloneDeep(data);
        this.saveRITransactList(true, true).then((res:any) => {
            if (res.yes) {
                this.reinspectRecord();
            }
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isSerialized = (data.length) ? 'T' : 'F';
            this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (data.length) ? 'T' : 'F';
            this.riSerialNumberModal.unloadComponent();
            this.saveRiRecord();
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
               this.riSerialNumberModal.unloadComponent();
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.reinspectRecord();
            }
        });
    }

    cancelChanges() {
        // Call domain's cancel changes first (clears criteria, resets flags)
        this.domain.cancelChanges();
        this.okOrCancelClickedInInitiationModal = true;

        // Status reversion is now handled in the main component's cancelChanges method

        // Restore original transaction data
        if (this.domain.initiationRecordsSavedLocally) {
            this.domain.modifiedRiIdentRec.transactList = lodash.cloneDeep(this.originalTransactList);
        }

        // Emit cancel event to parent component
        if (this.RIInitiationClickCancel) {
            this.RIInitiationClickCancel.emit(undefined);
        }
    }

    getDefaultUIConfig() {
        this.criticalView.set([
            {
                "id":             "partRevisionInitiation",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     this.isFieldsReadOnly || this.domain.riSetup.ignorePartRev == "T" || this.domain.riSetup.allowModPartRev == 'F',
                "isRequired":     false,
                "drawRedBorder":  this.domain.drawRedBorderRiIdent['partRevision'],
                "dataSource":     this.inspectionParams,
                "maxlength":      20,
                "bindValue":      "partRevision",
            },
            {
                "id":             "manufacturerInitiation",
                "elementType":    "searchableinput",
                "displayLabelID": "MANUFACTURER",
                "isVisible":      true,
                "isReadOnly":     this.isFieldsReadOnly,
                "isRequired":     this.domain.riSetup.manufactrValidate == 'V',
                "drawRedBorder":  this.domain.drawRedBorderRiIdent['manufacturer'],
                "dataSource":     this.inspectionParams,
                "maxlength":      255,
                "bindValue":      "manufacturer",
                "ngBlurEvent":    this.manufacturerChanged.bind(this),
                "ngClickEvent":   this.openManufacturerFindForm.bind(this)
            },
            {
                "id":             "factoryCodeInitiation",
                "elementType":    "searchableinput",
                "displayLabelID": "FACTORY_CODE",
                "isVisible":      true,
                "isReadOnly":     this.isFieldsReadOnly,
                "isRequired":     this.domain.riSetup.factoryValidate == 'V',
                "drawRedBorder":  this.domain.drawRedBorderRiIdent['factoryCode'],
                "dataSource":     this.inspectionParams,
                "maxlength":      255,
                "bindValue":      "factoryCode",
                "ngClickEvent":   this.openFactoryFindForm.bind(this),
                "ngBlurEvent":    this.locationCodeOrFactoryCodeChanged.bind(this),
            },
            {
                "id":             "locationInitiation",
                "elementType":    "searchableinput",
                "displayLabelID": "LOCATION_CODE",
                "isVisible":      true,
                "isReadOnly":     this.isFieldsReadOnly,
                "isRequired":     this.domain.riSetup.locationValidate == 'V',
                "drawRedBorder":  this.domain.drawRedBorderRiIdent['location'],
                "dataSource":     this.inspectionParams,
                "maxlength":      255,
                "bindValue":      "location",
                "ngClickEvent":   this.openLocationFindForm.bind(this),
                "ngBlurEvent":    this.locationCodeOrFactoryCodeChanged.bind(this),
            },
            {
                "id":                  "supplierInitiation",
                "elementType":         "input",
                "displayLabelID":      "SUPPLIER",
                "isVisible":           true,
                "isReadOnly":          true,
                "isRequired":          this.domain.riSetup.supplierValidate == 'V',
                "drawRedBorder":       this.domain.drawRedBorderRiIdent['supplier'],
                "dataSource":          this.inspectionParams,
                "maxlength":           255,
                "bindValue":           "supplier",
                "isDrilldown":         true,
                "drilldownClickEvent": this.supplierDrillDownOpen.bind(this)
            },
            {
                "id":                "siteCodeInitiation",
                "elementType":       "dropdown",
                "displayLabelID":    "SITE_CODE",
                "isVisible":         true,
                "isReadOnly":        this.isFieldsReadOnly || this.domain.riSetup.lockSiteCode == 'T',
                "isRequired":        this.domain.riSetup.supplierValidate == 'V' && this.userData.businessUnitObj.activateSupplierBySiteCode == 'T',
                "drawRedBorder":     this.domain.drawRedBorderRiIdent['siteCode'],
                "dataSource":        this.inspectionParams,
                "maxlength":         255,
                "bindValue":         "siteCode",
                "dropdownselection": 'siteCodeList'
            },
            {
                "id":                "iitypeInitiation",
                "elementType":       "dropdown",
                "displayLabelID":    "INSPECTION_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.inspectionParams,
                "maxlength":         255,
                "bindValue":         "iitype",
                "ngChangeEvent":     this.inspectionTypeChanged.bind(this),
                "dropdownselection": this.inspectionTypeList,
            },
            {
                "id":             "reinspectInitiation",
                "elementType":    "uicheckbox",
                "displayLabelID": "REINSPECTION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.inspectionParams,
                "maxlength":      255,
                "bindValue":      "reinspect"
            },
            {
                "id":             "programCodeInitiation",
                "elementType":    "searchableinput",
                "displayLabelID": "PROGRAM_CODE",
                "isVisible":      true,
                "isReadOnly":     this.isFieldsReadOnly,
                "isRequired":     this.domain.riSetup.programValidate == 'V',
                "drawRedBorder":  this.domain.drawRedBorderRiIdent['programCode'],
                "dataSource":     this.inspectionParams,
                "maxlength":      20,
                "bindValue":      "programCode",
                "ngClickEvent":   this.openProgramFindForm.bind(this),
                "helpdoc_key":    "PROGRAM_CODE"
            },
            {
                "id":             "wdsProjectInitiation",
                "elementType":    "searchableinput",
                "displayLabelID": "PROJECT",
                "isVisible":      true,
                "isReadOnly":     this.isFieldsReadOnly,
                "isRequired":     this.domain.riSetup.projectValidate == 'V',
                "drawRedBorder":  this.domain.drawRedBorderRiIdent['project'],
                "dataSource":     this.inspectionParams,
                "maxlength":      50,
                "bindValue":      "wdsProject",
                "ngClickEvent":   this.openProjectFindForm.bind(this),
                "helpdoc_key":    "PROJECT"
            },
        ]);
    }

    updateSiteCode() {
        if (this.inspectionParams) {
            this.inspectionParams.siteCodeList = [];
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.inspectionParams && this.inspectionParams.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.inspectionParams.supplier
            };
            this.riInitiationService.getSupplierName(params).subscribe(data => {
                this.inspectionParams.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.inspectionParams.siteCodeList && this.inspectionParams.siteCode && this.inspectionParams.siteCodeList.indexOf(this.inspectionParams.siteCode) < 0) {
                    this.inspectionParams.siteCode = "";
                }
                this.refreshDataSource.set(this.refreshDataSource() + 1);
            });
        }
    }

    initialFaiMessage (key) {
        if (this.domain.riSetup.notifyFai == 'T') {
            let msg = this.lang()[key];
            msg = msg.replace( "%1%", this.domain.modifiedRiIdentRec.riRecord.partNumber );
            this.tipSharedService.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!this.isSourceInspRecord()) {
                        this.inspectionParams.iitype = 'F';
                        this.oldIitype = 'F';
                    }
                    if (this.domain.riSetup.forceFiIfFirstArticle == 'T') {
                        this.setIITypeRO();
                    }
                } else {
                    this.inspectionParams.iitype = this.oldIiType;
                    $('#iitypeInitiation').focus();
                }
                this.modalHeader = this.lang()[this.headerList[this.inspectionParams.iitype]];
            });
        }
    }

    setIITypeRO() {
        if (this.criticalView()) {
            this.criticalView().forEach(obj => {
                if (obj.bindValue == 'iitype') obj.isReadOnly = true;
            });
        }
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView());
    }

    inspectionTypeChanged() {
        if (this.oldIitype == 'F' && this.inspectionParams.iitype != 'F' && this.domain.riSetup.notifyFai == 'T') {
            let msg = this.lang().FAI_NOT_ON_FILE.replace( "%1%", this.domain.modifiedRiIdentRec.riRecord.partNumber );
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!this.isSourceInspRecord()) {
                        this.inspectionParams.iitype = 'F';
                        this.oldIitype = 'F';
                    }
                    this.modalHeader = this.lang()[this.headerList['F']];
                } else {
                    this.oldIitype = this.inspectionParams.iitype;
                    this.modalHeader = this.lang()[this.headerList[this.inspectionParams.iitype]];
                    $('#iitypeInitiation').focus();
                }
            });
        } else {
            this.oldIitype = this.inspectionParams.iitype;
            this.modalHeader = this.lang()[this.headerList[this.inspectionParams.iitype]];
        }
    }

    // find forms

    openFactoryFindForm() {
        let useLocatioToFactoryRel: boolean = this.domain.riSetup.useLocationFactoryRel == 'T';
        this.factoryFindFormComponent.loadComponent().then(element=>{
            element.showFindForm("RI", false, useLocatioToFactoryRel ? this.inspectionParams.location : null);
        });
    }
    factoryFindFormGridClickOK(rowData) {
        this.inspectionParams.factoryCode = rowData[0].factoryCode;
        this.locationCodeOrFactoryCodeChanged().then(() => {
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        });
    }

    openLocationFindForm() {
       this.locationFindForm.loadComponent().then(element=>{
           element.showFindForm();
       })
    }
    locationFindFormGridClickOK(rowData) {
        this.inspectionParams.location = rowData[0].locateCode;
        this.locationCodeOrFactoryCodeChanged().then(() => {
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        });
    }

    openManufacturerFindForm() {
       this.manufacturerFindFormComponent.loadComponent().then(element =>{
                element.showFindForm(false);
       })
    }
    manufacturerFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0) {
            this.inspectionParams.manufacturer = rowData[0].manufacturer;
            this.manufacturerChanged().then(() => {
                this.refreshDataSource.set(this.refreshDataSource() + 1);
            });
        }

    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.inspectionParams.supplier, this.lang().SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER);
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.domain.currentSelectedRI.businessUnit,
                "drilldownType":  type
            };
            this.infoDrillDown.loadComponent().then(element =>{
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    // Other modals

    openAddOrRemoveSerialModal() {
        if (this.isEligibleToOpenSerialModal()) {
            let uniqueTraceableElementList = this.getUniqueTraceableElementList();
            if (uniqueTraceableElementList.length > 0) {
                this.takeConfirmationToOpenTraceableElementSelectModal().then(confirm => {
                    if (confirm) {
                        this.domain.traceableElementSelectModal.loadComponent().then(element =>{
                            element.openTraceableElementSelectModal(this, uniqueTraceableElementList);
                        });
                    }
                });
            } else {
                this.riSerialNumberModal.loadComponent().then(element =>{
                    element.openRISerialNumberModal();
                });
            }
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SERIAL_NUMBERS_CANNOT_BE_ASSIGNED_WITH_ONLY_PARTIAL_TRACEABLE_ELEMENTS"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openRITraceabilityModal() {
        if (this.isEligibleToOpenTraceabilityModal()) {
           this.domain.riTraceabilityModal.loadComponent().then(element =>{
                element.openRITraceabilityModal(true);
           })
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("TRACEABLE_ELEMENTS_CANNOT_BE_ADDED_WITH_ONLY_PARTIAL_SERIAL_NUMBER_ASSIGNMENT"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    canAddOrRemoveTraceability() {
        if (this.isSourceInspRecord()) {
            return !this.isSourceInspAndNotLotControlled();
        }
        return ((this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T') ? (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length) : true);
    }

    openRIAssociatedSubTierModal() {
        const gridData = this.domain.riAssociatedSubTierSuppliersGridData();
        if (gridData && gridData.length > 0) {
            this.openRiAssociatedSubTierSuppliersModal();
            return;
        }

        let associatedSubtiersRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "supplierNumber": this.domain.currentSelectedRI.supplier,
            "siteCode":       this.domain.currentSelectedRI.siteCode
        };
        this.riInitiationService.getSupplierSubtiersList(associatedSubtiersRequestDTO)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riAssociatedSubTierSuppliersGridData.set(data.subtiers ? data.subtiers : []);
                    this.openRiAssociatedSubTierSuppliersModal();
                }
            });
    }

    openRiAssociatedSubTierSuppliersModal() {
        this.domain.associatedSubtiersIndices = [];
        ($(this.riinitiationmodal().nativeElement) as any).modal('hide');
        this.subTierModal.loadComponent().then(element=>{
            element.openRIAssociatedSubTierSuppliersListingModal('RIInitiation');
        })
    }

    showRIInitiationModal() {
        ($(this.riinitiationmodal().nativeElement) as any).modal('show');
    }

    disableAddSubTier() {
        return this.domain.riSetup.activateSubTierSupplier == "D" || this.isSourceInspRecord();
    }

    isSourceInspRecord() {
        return this.domain.currentSelectedRI && this.domain.currentSelectedRI.inspOrigin == 'S';
    }

    isEligibleToOpenSerialModal() {
        let lotQty: any = lodash.get(this, 'domain.currentSelectedRI.lotQty');
        let transactList: any = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        transactList = transactList.filter(item => isNullOrEmptyString(item.beginningSn));
        let totalQty = this.getTotalQtyOfTransactList(transactList);
        return totalQty == 0 || totalQty == lotQty;
    }

    isEligibleToOpenTraceabilityModal() {
        let lotQty: number = lodash.get(this, 'domain.currentSelectedRI.lotQty');
        let transactList: any = lodash.get(this, 'domain.modifiedRiIdentRec.transactList', []);
        transactList = transactList.filter(item => item.beginningSn);
        return transactList.length == 0 || transactList.length == lotQty;
    }

    getTotalQtyOfTransactList(transactList) {
        let totalQty = 0;
        transactList.forEach(item => totalQty += item.qtySn);
        return totalQty;
    }

    setOriginalTransactListIfEscapeButtonClicked(modalId) {
        $("#" + modalId).on("hide.bs.modal", () => {

            if (!this.okOrCancelClickedInInitiationModal && !this.domain.isInitiationStarted) {
                if(!this.domain.isInitiationStarted) {
                    this.domain.cancelChanges();
                }
                this.domain.modifiedRiIdentRec.transactList = lodash.cloneDeep(this.originalTransactList);
            }
            $("#" + modalId).off('hide.bs.modal');
        });
    }

    isSourceInspAndNotSerialize() {
        return this.isSourceInspRecord()
                && this.domain.currentSelectedRI.isSerialized != 'T';
    }

    isSourceInspAndNotLotControlled() {
        return this.isSourceInspRecord()
                && this.domain.currentSelectedRI.isLotControlled != 'T';
    }
    openRIInitiationModal() {
        ($(this.riinitiationmodal().nativeElement) as any).modal('show');
        this.getMaster();
        this.defaultInspectionTypeSet = false;
        this.initializeUILayout();
        this.okOrCancelClickedInInitiationModal = false;
        this.setOriginalTransactListIfEscapeButtonClicked('riinitiationmodal');
        this.refreshDataSource.set(this.refreshDataSource() + 1);
    }

    locationCodeOrFactoryCodeChanged() {
        return this.hasRelLocationCodeWithFactoryCode(this.inspectionParams.factoryCode, this.inspectionParams.location).then((hasRelation) => {
            if (!hasRelation) {
                this.inspectionParams.factoryCode = "";
                let warningMessage = this.getVariMessage("FACTORY_INVALID_AGAINST_LOCATION");
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        })
    }

    openProgramFindForm() {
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
        this.inspectionParams.programCode = rowData[0].programCode;
        this.refreshDataSource.set(this.refreshDataSource() + 1);
    }

    openProjectFindForm() {
        this.projectFindForm.loadComponent().then(element=>{
            element.showFindForm();
        })
    }

    projectFindFormGridClickOK(rowData: ProjectFindFormEvent) {
        this.inspectionParams.wdsProject = rowData[0].project;
        this.refreshDataSource.set(this.refreshDataSource() + 1);
    }

    inspectParamsForValidation(riRecord: any, isValidatingIdentificationTab: boolean): RICriteriaRequestDTO {
        if(isValidatingIdentificationTab) {
            // Field validation parameters for Identification Tab (include all validations)
            return {
                "supplier":             riRecord.supplier,
                "siteCode":             riRecord.siteCode,
                "manufacturer":         riRecord.manufacturer,
                "location":             riRecord.location,
                "factoryCode":          riRecord.factoryCode,
                "programCode":          riRecord.programCode,
                "wdsProject":           riRecord.wdsProject,
                "poNumber":             this.domain.modifiedRiIdentRec.riRecord.poNumber,
                "partRevision":         riRecord.partRevision,
                "partNumber":           this.domain.modifiedRiIdentRec.riRecord.partNumber,
                "contract":             this.domain.modifiedRiIdentRec.riRecord.contract,
                "partFamily":           this.domain.modifiedRiIdentRec.riRecord.partFamily,
                "warehouse":            this.domain.modifiedRiIdentRec.riRecord.warehouse,
                "partCriticalityCode":  this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode,
                "partGroup":            this.domain.modifiedRiIdentRec.riRecord.partGroup,
            }
        } else {
            // Field validation parameters for Inspection Parameters Modal
            // For Source Inspection (SI), these fields are NOT in the initiation modal and should only be
            // validated during Identification save. For Receiving Inspection (RI), these fields ARE in the
            // initiation modal and should be validated here (Ticket 2530509).
            const isSI = this.isSourceInspRecord();
            console.log('🔍 [DEBUG] inspectParamsForValidation - isSourceInspRecord:', isSI);
            console.log('🔍 [DEBUG] inspOrigin:', this.domain.currentSelectedRI?.inspOrigin);

            if (isSI) {
                // Source Inspection: Only validate minimal fields (fields not in SI initiation modal)
                console.log('✅ [DEBUG] Returning minimal fields for SI');
                return {
                    "supplier":             riRecord.supplier,
                    "siteCode":             riRecord.siteCode,
                    "partNumber":           this.domain.modifiedRiIdentRec.riRecord.partNumber
                }
            } else {
                // Receiving Inspection: Validate all inspection parameter fields (they ARE in RI initiation modal)
                console.log('✅ [DEBUG] Returning all fields for RI');
                return {
                    "supplier":             riRecord.supplier,
                    "siteCode":             riRecord.siteCode,
                    "manufacturer":         this.domain.initiationData?.manufacturer,
                    "location":             this.domain.initiationData?.location,
                    "factoryCode":          this.domain.initiationData?.factoryCode,
                    "programCode":          this.domain.initiationData?.programCode,
                    "wdsProject":           this.domain.initiationData?.wdsProject,
                    "partRevision":         this.domain.initiationData?.partRevision,
                    "partNumber":           this.domain.modifiedRiIdentRec.riRecord.partNumber
                }
            }
        }
    }

    validateTraceability(): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            let missingParams = this.getMissingSiRequiredParams();
            if (!isNullOrEmpty(missingParams)) {
                if (this.domain.riSetup.invokeTraceControl.toUpperCase() == "P") {
                    let message = this.lang().NON_SERIALIZED_WARN_MSG_PREVENT;
                    message = message.replace("%1%", missingParams);
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    reject();
                } else if (this.domain.riSetup.invokeTraceControl.toUpperCase() == "M") {
                    let message = this.lang().NON_SERIALIZED_WARN_MSG_SOFT;
                    message = message.replace("%1%", missingParams);
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            resolve();
                        } else {
                            this.showRIInitiationModal();
                            reject();
                        }
                    });
                } else {
                    resolve();
                }
            } else {
                resolve();
            }
        })
    }

    getMissingSiRequiredParams(): string {
        let missingParams = [this.shouldWarnSiForSerial(), this.shouldWarnSiForLotCode(), this.shouldWarnSiForDateCode(), this.shouldWarnSiForHeatCode()];
        let missingParamsMsg = "";
        missingParams.forEach(param => {
            if (!isNullOrEmpty(param)) {
                if (!isNullOrEmpty(missingParamsMsg)) {
                    missingParamsMsg += ", ";
                }
                missingParamsMsg += param;
            }
        });
        return missingParamsMsg;
    }

    shouldWarnSiForSerial(): string {
        let missingParam = null;
        let currentTransactList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
        if (this.isSourceInspRecord()
        && (this.domain.currentSelectedRI.isSerialized == 'T' || this.isPartNumTraceBySerial())
        && (isNullOrUndefined(currentTransactList) || currentTransactList.length == 0 ||
        currentTransactList.some(row => !row.beginningSn))) {
            missingParam = "Serial Numbers";
        }
        return missingParam;
    }

    shouldWarnSiForLotCode(): string {
        let missingParam = null;
        let currentTransactList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
        // Bug 2480930: Check specific traceability flag only
        if (this.isSourceInspRecord()
        && this.itemMasterData?.traceByLotCode == 'T'
        && (isNullOrUndefined(currentTransactList) || currentTransactList.length == 0 ||
        currentTransactList.some(row => !row.lotCode))) {
            missingParam = "Lot Code";
        }
        return missingParam;
    }

    shouldWarnSiForDateCode(): string {
        let missingParam = null;
        let currentTransactList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
        // Bug 2480930: Check specific traceability flag only
        if (this.isSourceInspRecord()
        && this.itemMasterData?.traceByDateCode == 'T'
        && (isNullOrUndefined(currentTransactList) || currentTransactList.length == 0
        || currentTransactList.some(row => !row.dateCode))) {
            missingParam = "Date Code";
        }
        return missingParam;
    }

    shouldWarnSiForHeatCode(): string {
        let missingParam = null;
        let currentTransactList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
        // Bug 2480930: Check specific traceability flag only
        if (this.isSourceInspRecord()
        && this.itemMasterData?.traceByHeatCode == 'T'
        && (isNullOrUndefined(currentTransactList) || currentTransactList.length == 0 ||
        currentTransactList.some(row => !row.heatCode)
        )) {
            missingParam = "Heat Code";
        }
        return missingParam;
    }

    isPartNumLotControlled(): boolean {
        return this.itemMasterData?.traceByHeatCode == 'T' || this.itemMasterData?.traceByLotCode == 'T'
        || this.itemMasterData?.traceByDateCode == 'T';
    }

    isPartNumTraceBySerial(): boolean {
        return this.itemMasterData?.traceBySerialNumber == 'T';
    }

    disableAddSerialsBtn(): boolean {
        return this.isSourceInspAndNotSerialize() && !this.isPartNumTraceBySerial();
    }

    disableTraceabilityBtn(): boolean {
        return !this.canAddOrRemoveTraceability() && !this.isPartNumLotControlled();
    }
}


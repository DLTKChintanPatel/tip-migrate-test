import lodash from "lodash";
import $log from 'hlog';
import { Router } from '@angular/router';
import { Signal, signal, WritableSignal } from '@angular/core';
import { NotificationService } from "../../common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController, { AttachmentModuleName} from "../baseComponent.controller";
import NonconformanceDomain from "./nonconformance.domain";
import NonconformanceService from "./nonconformance.service";
import { generateRecordLockInfoMessage } from "../../utils/recordLockUtils";
import { firstValueFrom } from "../../utils/observableUtils";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { NonconformanceDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { Nonconform } from "src/sm_client/app/common/dataservice/domain/nonconform.model";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { NcCostPopupRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCostPopupRequestDTO.model";
import { GDllForms } from "src/sm_client/app/common/dataservice/domain/gDllForms.model";
import { NcCostPopup } from "src/sm_client/app/common/dataservice/domain/ncCostPopup.model";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { InfoDrilldownRequestDTO } from "../../common/dataservice/dto/infoDrilldownRequestDTO.model";
import { Ncline } from '../../common/dataservice/domain/ncline.model';
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../utils/dateUtils";
import { NcCustomDataSaveRequestDTO } from "../../common/dataservice/dto/ncCustomDataSaveRequestDTO.model";
import { NcCustomElementDataDTO } from "../../common/dataservice/dto/ncCustomElementDataDTO.model";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { tfToBoolean } from "../../utils/tipUtils";
import { TraceableElementDTO } from "src/sm_client/app/common/dataservice/dto/traceableElementDTO.model";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { NcTypeExtDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model";
import { CustomElementDTO } from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import { uiLayoutUtils } from "../../utils/uiLayoutUtils";
import { NcCustomDataGetRequestDTO } from "../../common/dataservice/dto/ncCustomDataGetRequestDTO.model";
import { MemoRequestDTO } from "../../common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "../../common/dataservice/dto/memoResponseDTO.model";
import { NcCustomData } from "../../common/dataservice/domain/ncCustomData.model";
import { TipAttachmentSettings } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { ElementSpecificDataDTO } from "../../common/dataservice/dto/elementSpecificDataDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { NcSQMListDTO } from "../../common/dataservice/dto/ncSQMListDTO.model";
import { DataSegmentFindFormEvent, DataSegmentFindFormComponent } from "../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { NcTypeSetupDomain } from "./ncAdministration/ncTypeSetup/ncTypeSetup.domain";
import { NcTypeTaskPlanTemplate } from "../../common/dataservice/domain/ncTypeTaskPlanTemplate.model";
import { NCTypeTaskPLanTemplateRequestDTO } from "../../common/dataservice/dto/nCTypeTaskPLanTemplateRequestDTO.model";
import { NcPwadmin } from "../../common/dataservice/domain/ncPwadmin.model";
import { TipUiSortableOptions } from "../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { GetUpperLevelForUpdateFromNcRequestDTO } from "../../common/dataservice/dto/getUpperLevelForUpdateFromNcRequestDTO.model";
import { SnUpperLevel } from "../../common/dataservice/domain/snUpperLevel.model";
import { UpdateTraceableConfigurationFromNcRequestDTO } from "../../common/dataservice/dto/updateTraceableConfigurationFromNcRequestDTO.model";
import { NcTaskPlanDTO } from "../../common/dataservice/dto/ncTaskPlanDTO.model";
import { NcTaskPlanTemplateResponseDTO } from "../../common/dataservice/dto/ncTaskPlanTemplateResponseDTO.model";
import { NcBaseDTO } from "../../common/dataservice/dto/ncBaseDTO.model";
import { NcCreateAndUpdateRequestDTO } from "../../common/dataservice/dto/ncCreateAndUpdateRequestDTO.model";
import { GCauseCodes } from "../../common/dataservice/domain/gCauseCodes.model";
import { GDispCodes } from "../../common/dataservice/domain/gDispCodes.model";
import { NclineD } from "../../common/dataservice/domain/nclineD.model";
import { NclineCls } from "../../common/dataservice/domain/nclineCls.model";
import { NclineC } from "../../common/dataservice/domain/nclineC.model";
import { GCaCode } from "../../common/dataservice/domain/gCaCode.model";
import { GDefectCodes } from "../../common/dataservice/domain/gDefectCodes.model";
import { GProcessCodes } from "../../common/dataservice/domain/gProcessCodes.model";
import { listNullOrEmpty } from "../../utils/listUtils";
import { NcWorkflowHoldStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncWorkflowHoldStatusRequestDTO.model";
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { ReassigneeFindFormComponent, ReassignFindFormReassignEvent, SupplierRestrictOptions } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { ReassignNcRequestDTO } from 'src/sm_client/app/common/dataservice/dto/reassignNcRequestDTO.model';
import { map } from "rxjs/operators";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { REQUIRED_LINE_NUM_FOR_TIP_POPUP, TIP_POPUP_CODE_TYPES, TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular";
import { PopupAdditionalParamsType } from "src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.component";
import { ShopFloorWorkOrderItem } from "../shopFloorExecution/shopFloorExecution.types";
import { QueryBuilderQueryType } from "../tipBasicComponents/query-builder/query-builder.types";
import { ItemMasterRequestDTO } from "../../common/dataservice/dto/itemMasterRequestDTO.model";
import { ItemMasterDTO } from "../../common/dataservice/dto/itemMasterDTO.model";

// NC query-builder column IDs (sourced from Q_FIELD seed data; stable across releases).
// Used by loadSfeQuery() to build the conditions array sent to nc/queryNCList.
const NC_Q_FIELD_WORK_ORDER     = 121;
const NC_Q_FIELD_NC_STATUS      = 132;
const NC_Q_FIELD_OPERATION_CODE = 218;
const NC_Q_FIELD_STEP_ORDER     = 232;
const NC_Q_FIELD_SUB_STEP_ORDER = 235;

export type NcLineAny = Ncline & NclineD & NclineC & NclineCls;

export type NcLineItem = Ncline & NclineD & NclineC & NclineCls & {
    causeCodeList?: GCauseCodes[];
    ncPreDispCodes?: GDispCodesExtended[];
    dispositions?: GDispCodesExtended[];
    ncCauseCodes?: GCauseCodesExtended[];
    correctCodeList?:  GCaCodeExtended[];
    ncDefectCodes?:  GDefectCodesExtended[];
    ncDefectLocations?:  ExtendedStringCodes[];
    ncProcessCodes?:  GProcessCodesExtended[];
    subtierSupplierList?: ExtendedStringCodes[];
    serials?: string[];
    complainCode?: string;
    causeCodeDescription?: string;
    defectCodeDescription?: string;
    preDispCodeDescription?: string;
    processCodeDescription?: string;
    description?: string;
    ncLine?: number;
    modLinkSN?: number;
    isTaskPlanEnable?: boolean;
    addLineAuto?: boolean;
    childNc?: Nonconform;
    responsibleUser?: string;
};

export type GDispCodesExtended = GDispCodes & {
    isItemDeleted?: boolean;
}

export type GCauseCodesExtended = GCauseCodes & {
    isItemDeleted?: boolean;
}

export type GProcessCodesExtended = GProcessCodes & {
    isItemDeleted?: boolean;
}

export type GDefectCodesExtended = GDefectCodes & {
    isItemDeleted?: boolean;
}

export type GCaCodeExtended = GCaCode & {
    isItemDeleted?: boolean;
}

export type ExtendedStringCodes = {
    name?: string;
    id?: string;
    isItemDeleted?: boolean;
}

export interface NcTaskPlanExtended extends NcTaskPlanDTO {
    inspectCompleteBool?: boolean;
    taskCompleteBool?: boolean;
    isEditable?: boolean;
    taskCompleteIsEditable?: boolean;
    inspectCompleteIsEditable?: boolean;
    isTaskCompleting?: boolean;
    isTaskReopening?: boolean;
    isInspectionCompleteViewOnly?: boolean;
    isTaskCompleteViewOnly?: boolean;
    isExpanded?: boolean;
    isDateExtendedUpdated?: boolean;
}
export interface ExtendedNonconform extends Nonconform {
    siteCodeList?: string[];
    supplierList?: string[];
    docPriorityList?: string[];
    fracasIdentifierList?: ExtendedStringCodes[];
    partCriticalityList?: {id?:string; name?:string}[];
    modLinkTransactSn?: number;
    lotCode?: string;
    warehouse?: string;
    ncToolDesc?: string;
    ncLineDCompSerialNum?: string;
}
export interface ExtendedNonconformanceDTO extends NonconformanceDTO {
    ncLineDCompSerialNum?: string;
    ncRecord?: ExtendedNonconform;
    descriptionText?: string;
}
export interface ExtendedNonconform extends Nonconform {
    siteCodeList?: string[];
    supplierList?: string[];
    docPriorityList?: string[];
    fracasIdentifierList?: ExtendedStringCodes[];
    partCriticalityList?: {id?:string; name?:string}[];
    modLinkTransactSn?: number;
    lotCode?: string;
    warehouse?: string;
    ncToolDesc?: string;
    notUpdateViews?: boolean;
}

export type WorkFlowDataType = {
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    holdOperationCode?: string;
    holdStepOrder?: number;
    holdStepOrderSub?: number;
    reworkOperationCode?: string;
    reworkStepOrder?: number;
    reworkStepOrderSub?: number;
}
export class NonconformanceCommonController extends BaseComponentController {
    siState: string;
    ncRecord: ExtendedNonconform = {};
    ncLineItem: NcLineItem;
    gDllFormsRec = signal<GDllForms>(null);
    popup67Obj: NcCostPopup;
    goingToStateWithoutSaving: string;
    goingToStateParam: any;
    alreadyWarnedForClockOn: boolean;
    doExtendChecks: boolean;
    currentWorkflow: WorkFlowDataType;
	customElementData: any;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    customElementMemoUpdating = signal<boolean>(false);
    saveCustomDataFromOtherModule = signal<boolean>(false);
    customDataDivArray = signal<TipQaUiElementId[]>([]);
    ncType: NcTypeExtDTO;
    hasCustomElement = signal<boolean>(false);
    isCustomElementUpdated = signal<boolean>(false);
    NCDrawerView = signal<TipQaUiElement[]>([]);
    popupView = signal<TipQaUiElement[]>([]);
	isFromNcUIConfig = signal<boolean>(false);
    refToMemoText: string;
    customElementDataByLetter = signal<Map<string, any>>(new Map());
    validData: boolean;
    focusId: string
    originalNCDrawerView: TipQaUiElement[] = [];
	ncTypeSetupDomain: NcTypeSetupDomain;
    hasDestroyedSerial = signal<boolean>(false);
    ncData: ExtendedNonconformanceDTO;
    ncDataCopy: ExtendedNonconformanceDTO;
    ncPwAdmin: NcPwadmin;
    // TFS-2528864: Store promises to prevent duplicate pwAdmin API calls
    // When parent and child components initialize simultaneously, both call getPwAdmin() causing duplicates
    // Store the promise from first call so subsequent calls can reuse it instead of making new API requests
    pwAdminLoadPromise: Promise<boolean>;
    caPwAdminLoadPromise: Promise<void>;
    sortableOptionsNCDrawer: TipUiSortableOptions;
    receiving = signal<boolean>(false);
    updating = signal<boolean>(false);
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: SupplierRestrictOptions,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}
	internalUser: boolean;
	ncWorkflowUpdated = signal<boolean>(false);
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    fiveWhyPopUpTitle: string;
    moduleName: string;
    dmWhereUsedDataChanged = signal<boolean>(false);
    recordLockIsProcessing: boolean = false;

    // ✨ Signal to trigger UI refresh when readonly states change (for OnPush change detection)
    refreshDataSource = signal<number>(0);
    zoomMemoForm: Signal<TipZoomMemoFormComponent>;
    zoomElement: TipQaUiElement;
	ncLineItemOrig: NcLineItem;
    combinedArrayOfAllSection = signal<TipQaUiElement[][]>([]);

	constructor(public name: string, public domain: NonconformanceDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public nonconformanceService: NonconformanceService, router: Router) {

			super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

			// Seed the domain's BU context so the standard BU-change reset works for the NC
			// process/list flow. BaseComponentController (super) compares domain.userData (the
			// BU from the previous visit) against the current user's BU and calls domain.clear()
			// when they differ. The NC process flow never seeded domain.userData, so shouldClear()
			// always returned false and stale NC query criteria (lastQuery/qfQuery) leaked across
			// Business Unit switches. super() has already run its shouldClear()/clear() check above,
			// so re-arming here records the current BU for the next construction to detect a change.
			// Gated by TFS 2536684 feature flag; when off, the pre-fix behavior is preserved.
			if (this.domain.isBuSwitchQueryResetEnabled() && this.userData) {
				this.domain.setUserData(this.userData);
			}
	}

    onInit() {
        super.onInit();
        // TFS-2528864: Use parallel loading instead of sequential getPwAdmin()
        // This starts both nc/pwAdmin and ca/pwAdmin API calls simultaneously
        // Previous implementation was sequential: getNcPwAdmin → getCAPwAdmin (took ~350ms)
        // Parallel implementation: both calls start at same time (takes ~200ms - max of the two)
        // Performance gain: ~150-200ms per component initialization
        this.loadAllPwAdminParallel();
        if (!this.domain.startMs) {
            this.domain.startMs = this.tipSharedService.angularDataService.getStartMs();
        }
        this.domain.allAttachmentBarComponents.set([]);
        this.domain.updateTcModalRecord = {};
        this.domain.isNcUpdating.set(false);
        this.domain.isCustomDataLoading.set(false);
        this.dmWhereUsedDataChanged.set(false);
        this.domain.userHasEditAccess.set(this.getUserHasEditAccess());
        this.domain.userHasViewAccessNcType.set(this.getUserHasViewAccess());
        this.domain.relatedNcTypeAllowsEdit.set(this.getNcTypeAllowEdit());
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.domain.isDoneButtonClicked.set(false);
    }

    getPwAdmin(): Promise<boolean> {
        // TFS-2528864: Return existing promise if API call is already in progress or completed
        // This prevents duplicate nc/pwAdmin API calls when multiple components initialize simultaneously
        // NOTE: This method now only loads NC PwAdmin. For parallel loading of both NC and CA PwAdmin,
        // use loadAllPwAdminParallel() instead (called in onInit())
        if (this.pwAdminLoadPromise) {
            return this.pwAdminLoadPromise;
        }

        if (!objectIsEmpty(this.domain.getPwAdmin())) {
            return Promise.resolve(true);
        }

        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        // TFS-2528864: Store the promise so child components can reuse it instead of making duplicate API calls
        this.pwAdminLoadPromise = firstValueFrom(this.nonconformanceService.getNcPwAdmin(params))
            .then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setPwAdmin(data.ncPwAdmin);
                    // REMOVED: this.getCAPwAdmin() - no longer called here to enable parallel loading
                    // Both API calls are now initiated simultaneously in loadAllPwAdminParallel()
                }
                return true;
            });

        return this.pwAdminLoadPromise;
    }

    getCAPwAdmin(): void {
        // TFS-2528864: Return early if API call is already in progress or completed
        // This prevents duplicate ca/pwAdmin API calls when multiple components initialize simultaneously
        if (this.caPwAdminLoadPromise) {
            return;
        }

        if (this.objectIsEmpty(this.domain.caPwAdmin())) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            // TFS-2528864: Store the promise so subsequent calls don't make duplicate API requests
            this.caPwAdminLoadPromise = firstValueFrom(this.nonconformanceService.getCaPwAdmin(params))
                .then(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.caPwAdmin.set(data.caPwadmin);
                    }
                });
        }
    }

    /**
     * TFS-2528864: Load both NC PwAdmin and CA PwAdmin API calls in parallel
     *
     * Previous implementation was sequential:
     *   getPwAdmin() → waits for response → getCAPwAdmin()
     *   Total time: ncPwAdmin time + caPwAdmin time (~350ms)
     *
     * New parallel implementation:
     *   Promise.all([ncPwAdmin, caPwAdmin]) - both start simultaneously
     *   Total time: max(ncPwAdmin time, caPwAdmin time) (~200ms)
     *
     * Performance Gain: ~150-200ms per component initialization
     *
     * Usage:
     *   Called in onInit() to initiate parallel loading
     *   Child components can use pwAdminLoadPromise to wait for completion
     *
     * @returns Promise that resolves when both API calls complete
     */
    loadAllPwAdminParallel(): Promise<[boolean, void]> {
        // If both promises already exist, return them
        if (this.pwAdminLoadPromise && this.caPwAdminLoadPromise) {
            return Promise.all([this.pwAdminLoadPromise, this.caPwAdminLoadPromise]);
        }

        // Initialize NC PwAdmin promise if not already started
        if (!this.pwAdminLoadPromise) {
            if (!objectIsEmpty(this.domain.getPwAdmin())) {
                this.pwAdminLoadPromise = Promise.resolve(true);
            } else {
                let params: pwAdminRequestDTO = {
                    "loginId":      this.userData.loginId,
                    "businessUnit": this.userData.businessUnit
                };

                this.pwAdminLoadPromise = firstValueFrom(this.nonconformanceService.getNcPwAdmin(params))
                    .then(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.domain.setPwAdmin(data.ncPwAdmin);
                        }
                        return true;
                    });
            }
        }

        // Initialize CA PwAdmin promise IN PARALLEL (not waiting for NC PwAdmin)
        if (!this.caPwAdminLoadPromise) {
            if (!this.objectIsEmpty(this.domain.caPwAdmin())) {
                this.caPwAdminLoadPromise = Promise.resolve();
            } else {
                let params: pwAdminRequestDTO = {
                    "loginId":      this.userData.loginId,
                    "businessUnit": this.userData.businessUnit
                };

                this.caPwAdminLoadPromise = firstValueFrom(this.nonconformanceService.getCaPwAdmin(params))
                    .then(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.domain.caPwAdmin.set(data.caPwadmin);
                        }
                    });
            }
        }

        // Return both promises to execute in parallel
        return Promise.all([this.pwAdminLoadPromise, this.caPwAdminLoadPromise]);
    }

    getUserHasEditAccess(): boolean {
        return (!this.objectIsEmpty(this.userData.menuAccessMap.NCfrmNcProcess65) && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'E')
            && !this.isShopFloorNcViewOnly();
    }

    /**
     * Checks if a data segment can be edited based on toggle and permissions
     *
     * For data segments, toggle + permission control editability for ALL statuses:
     * - Toggle OFF → Always READ-ONLY (regardless of status or permission)
     * - Toggle ON + Status = VD → Always READ-ONLY
     * - Toggle ON + Status = CLS → Check alwEditWoRevCls permission
     * - Toggle ON + Any other status → Check alwEditWoRev permission
     *
     *
     * @param element The UI element (data segment) to check
     * @param allowedStatuses Array of statuses where edit is normally allowed (not used for data segments)
     * @returns true if segment can be edited
     */
    canEditSegmentWithoutReversing(element: TipQaUiElement, allowedStatuses: string[]): boolean {
        const currentStatus = this.ncRecord?.ncStatus;

        if (!currentStatus || !element) {
            return false;
        }

        // From this point, check status-based rules.

        // VD (Void) status: NEVER editable, even with toggle and permission
        if (currentStatus === 'VD') {
            return false;
        }

        // From this point: toggle is ON, status is NOT VD
        // For data segments, permission must ALWAYS be checked (even for normal editable statuses)
        // This ensures toggle + permission control editability for ALL statuses

        const ncPwAdmin = this.domain.getPwAdmin();

        // CLS (Closed) status: Requires specific permission for closed status
        // TFS-2456350-AJG-0002.04: CLS + Toggle ON + Permission ON → Editable
        // TFS-2456350-AJG-0002.06: CLS + Toggle ON + Permission OFF → Read-only
        // TFS-2456350-AJG-0003.05: CLS + Toggle OFF + Permission ON → Read-only
        if (currentStatus === 'CLS') {
            return element.canEditWithoutReversing === true && ncPwAdmin?.alwEditWoRevCls === 'T';
        }

        // For ALL other statuses (including normal editable statuses like NEW, SPR, WPD, and others like WCA, WD, WCL)
        // requires permission 1
        // TFS-2456350-AJG-0002.01 & 0002.02
        return element.canEditWithoutReversing === true && ncPwAdmin?.alwEditWoRev === 'T';
    }

    /**
     * Determines if a segment should be read-only based on comprehensive edit checks
     * @param element The UI element
     * @param allowedStatuses Array of statuses where edit is normally allowed for this tab
     * @returns true if element should be read-only
     */
    isSegmentReadOnly(element: TipQaUiElement, allowedStatuses: string[]): boolean {
        // Basic permission checks
        if (!this.domain.userHasEditAccess() ||
            this.domain.readOnlyForSupplierRestrictedUser() ||
            !this.domain.relatedNcTypeAllowsEdit()) {
            return true;
        }

        const currentStatus = this.ncRecord?.ncStatus;

        // If status is in the normally-editable set for this tab, the feature does not apply —
        // fields remain editable as they always were. The "Edit without Reversing" feature only
        // adds editability for statuses outside this set.
        if (allowedStatuses.includes(currentStatus)) {
            return false;
        }

        // Status is outside the normal editable range → check toggle + permission
        return !this.canEditSegmentWithoutReversing(element, allowedStatuses);
    }

    getNcTypeAllowEdit(): boolean {
        return (!this.domain.getNcData() || !this.domain.getNcData().ncRecord
                    || this.userData.allowDenyMap.NCTypesEdit.includes(this.domain.getNcData().ncRecord.ncType));
    }

    getUserHasViewAccess(): boolean {
        return (!this.objectIsEmpty(this.userData.menuAccessMap.NCfrmNcType372) && this.userData.menuAccessMap.NCfrmNcType372.accessType == 'V');
    }

    isShopFloorNcViewOnly(): boolean {
        return this.domain.isShopFloorNc() && lodash.get(this, 'userData.menuAccessMap.SFEfrmSfeProcess822.accessType', 'V') !== 'E';
    }

    dataModified(): void {
        let ncRecord = this.domain.ncRecord();
        if ( ncRecord.ncsn) {
            this.domain.isNcUpdating.set(true);
            this.lockNcRecord(ncRecord.ncsn);
        }
        this.refreshDataSource.update(v => v + 1);
    }

    lockNcRecord(ncsn) {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn && !this.recordLockIsProcessing) {
            this.recordLockIsProcessing = true;
            this.lockNc(ncsn).then(()=>{
                this.recordLockIsProcessing = false;
            });
        }
    }

    lockNc(ncsn: number): Promise<RecordLockStatusDTO> {
        if (ncsn) {
            let params: NonconformanceGetRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "ncsn":         ncsn,
            };

            return firstValueFrom(this.nonconformanceService.nonconformanceLock(params)).then( data => {
                if (data && data.lockStatus) {
                    if (data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), data.lockStatus);
                        if (data.lockStatus.lockedInOtherSession === 'T') {
                            return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("NC", ncsn).then(() => {
                                        return data.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return data.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(ncsn, false);
                        }
                    } else {
                        this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), data.lockStatus);
                        this.updateLockStatus(0, true);
                    }
                    return data.lockStatus;
                }

                return null;
            });
        }
    }

    updateRecordLockWithNewSession(moduleCode: string, lockSn: number): Promise<void> {
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return firstValueFrom(this.nonconformanceService.updateRecordLockWithNewSession(params)).then(data => {
            if (data) {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.recordLock) {
                    this.updateLockStatus(data.recordLock.lockSn, false);
                }
            }
        });
    }

    updateLockStatus(lockSn: number, lockByOther: boolean) {
        this.domain.lockedNcsn = lockSn;
        this.domain.lockedByOther.set(lockByOther);
    }

    navigateToIdentification(params, reload?: boolean) {
        // this.$state.go('app.nonconformance.ncidentification', params);
        this.navigateToPage('ncidentification', params, reload);
    }

    navigateToPage(pageName: string, params?: any, reloadPage?: boolean) {
        // Convert to URL path based on current context
        let currentPath = this.tipSharedService.stateInfoService.getCurrentState();
        let urlPath: string;

        if (currentPath.indexOf('/app/nonconformance') != -1) {
            urlPath = `/app/nonconformance/${pageName}`;
        } else {
            urlPath = `/app/shopfloorexecution/sfenonconformance/sfe${pageName}`;
        }

        //If menu item access is 'N' for goingTo state then keep the user in same screen
        const currentUrl = this.router.url;
        if ((pageName == 'nccausecorrectiveaction' || pageName == 'sfenccausecorrectiveaction') && this.getMenuAccessMatch('NCtsCauseCorrect349') == 'N') {
            this.navigate([currentUrl], {});
            return;
        }
        if ((pageName == 'ncdisposition' || pageName == 'sfencdisposition') && this.getMenuAccessMatch('NCtsDisposition349') == 'N') {
            this.navigate([currentUrl], {});
            return;
        }
        if ((pageName == 'ncapprovals' || pageName == 'sfencapprovals') && this.getMenuAccessMatch('NCtsApprovals349') == 'N') {
            this.navigate([currentUrl], {});
            return;
        }
        if ((pageName == 'ncclosure' || pageName == 'sfencclosure') && this.getMenuAccessMatch('NCtsClosure349') == 'N') {
            this.navigate([currentUrl], {});
            return;
        }
        //If menu item access is not 'N' then take user to next screen
        if (reloadPage) {
            this.navigateWithReload(urlPath, params);
        } else {
            this.navigate([urlPath], params);
        }
    }

    getNc(row): Promise<NonconformanceDTO> {
        if (row) {
            if (!row.isNcViewOnly) {
                row.isNcViewOnly = (
                    !this.domain.userHasEditAccess() ||
                    !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.ncWhoResp, this.enums.MODULE_NAME.NC)) ? true : false ||
                    !this.domain.relatedNcTypeAllowsEdit();
            }
            let request: NonconformanceGetRequestDTO = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           row.ncsn,
                "ncnumber":       row.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "isNcViewOnly":   row.isNcViewOnly
            };
            return firstValueFrom(this.nonconformanceService.getNcRecord(request));
        }
    }

    getNcDescription(currentLetter: string): string {
        if (currentLetter != '') {
            if (!listNullOrEmpty(this.domain.getNcData().ncline)) {
                let ncLineTemp = this.domain.getNcData().ncline.find(line => line.ncLetter === currentLetter);
                if (ncLineTemp) {
                    return ncLineTemp.description;
                }
            }
        }
        return "";
    }

    getNcDescriptionAttachmentGrp(currentLetter: string): number {
        if (currentLetter != '') {
            if (!listNullOrEmpty(this.domain.getNcData().ncline)) {
                let ncLineTemp = this.domain.getNcData().ncline.find(line => line.ncLetter === currentLetter);
                if (ncLineTemp) {
                    return ncLineTemp.attachmentGrp;
                }
            }
        }
        return 0;
    }

    getNCLine(lines: NcLineAny[], currentLetter: string) {
        if (currentLetter != '') {
            if (!listNullOrEmpty(lines)) {
                return lines.find(line => line.ncLetter === currentLetter);
            }
        }
        return {};
    }

    getNCLineIndex(lines: NcLineAny[], currentLetter: string) {
        if (!listNullOrEmpty(lines)) {
            for (let i = 0; i < lines.length; i++) {
                return lines.findIndex(line => line.ncLetter === currentLetter);
            }
        }
        return -1; //Line doesn't exist
    }

    getLetterFromNumber(currentNumber: number): string {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = currentNumber / 26 < 1 ? '' : String.fromCharCode((currentNumber / 26) + 64);
        let secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    getNumberFromLetter(letter: string) {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getHighestNCLine(lines: NcLineAny[]) {
        if (!listNullOrEmpty(lines)) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < lines.length; i++) {
                if (this.getNumberFromLetter(lines[i].ncLetter) > this.getNumberFromLetter(lines[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return lines[largestNCLineIndex];
        }
        return {};
    }

    getMessageOrException(message: string) {
        if (message) {
            if (message.indexOf("exception") >= 0) {
                return message;
            } else {
                return this.getVariMessage(message);
            }
        } else {
            return null;
        }
    }

    unlockNc(ncsn: number, cleanup?: boolean, hideLoadPanel?: boolean) {
        // if ( this.domain.lockedNcsn != 0 ) {
        if (ncsn != 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "ncsn":         ncsn,
                "moduleCode":   "NC"
            };

            this.nonconformanceService.unlockNc(params, cleanup).subscribe();
            this.domain.lockedNcsn = 0;
        }
    }

    checkRecordLockStatus(ncsn: number): Promise<RecordLockStatusDTO> {
        let previouslock = lodash.cloneDeep(this.domain.lockedByOther());
        this.domain.lockedByOther.set(false);
        this.domain.recordLockStatusMessage = "";
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       ncsn,
            "moduleCode":   "NC"
        };
        return firstValueFrom(this.nonconformanceService.recordLockStatus(params)).then( data => {
            if (data) {
                if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), data);
                    this.updateLockStatus(0, true);
                } else if ( data.isLocked && data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = generateRecordLockInfoMessage(this.lang(), data);
                    if (data.lockedInOtherSession === 'T') {
                        return this.tipSharedService.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("NC", ncsn).then(() => {
                                    return data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return data;
                        });
                    } else {
                        this.updateLockStatus(ncsn, false);
                    }
                } else {
                    this.updateLockStatus(0, false);
                    if(previouslock) {
                        this.refreshSelectedRecord();
                    }
                }
                return data;
            }

            return null;
        });
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.setScreenReadOnly();
            let message = generateRecordLockInfoMessage(this.lang(), data);
            this.domain.recordLockStatusMessage = lodash.cloneDeep(message);
            this.domain.lockedByOther.set(true);
            this.domain.lockedNcsn = 0;
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "NC", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.tipSharedService.messageDialogBoxService,
                "handleLockInOtherSession": () => {
                    this.setScreenReadOnly();
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            }, true);
        }
    }

    saveAndCleanup(request: any, cleanup: boolean): void {
        this.ncDataWasSaved();
        this.tipSharedService.angularDataService.saveAndCleanupNc(request, cleanup);
    }

    resetEditFlags() {
        this.domain.isNcUpdating.set(false);
        this.domain.isNcCreating.set(false);
        this.domain.isNcCreateInit.set(false);
        this.dmWhereUsedDataChanged.set(false);
    }

    ncDataWasSaved() {
		if (this.domain.isNcCreating()) {
			this.domain.isGridUninitializedAfterRecordCreation = true;
		}
        this.domain.isNcCreating.set(false);
        this.domain.isNcCreateInit.set(false);
        this.domain.isNcUpdating.set(false);
        this.domain.ncTypeModified.set(false);
        let ncData = this.domain.getNcData();
        if (ncData && ncData.ncRecord && ncData.ncRecord.ncsn) {
            this.unlockNc(ncData.ncRecord.ncsn);
            if (this.dmWhereUsedDataChanged()) {
                this.applyDmWhereUsedChanges(this.userData.businessUnit, "NC", ncData.ncRecord.ncsn,
                ncData.ncRecord.ncsn, ncData.ncRecord.ncPn);
            }
        }
        this.dmWhereUsedDataChanged.set(false);
        if ( this.siState != '/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate' ) { //Do not refresh data if coming from T/I
            if (this.domain.externalDomain) {
                this.domain.externalDomain.refreshData = true;
            }
        }
    }

    setHeaderInfo(rowData: ExtendedNonconform): void {
        if (rowData) {
            this.domain.headerInfo.set({
                revision: rowData.revision,
                ncRev: rowData.ncRev,
                ncStatus: rowData.ncStatus,
                ncType: rowData.ncType,
                ncTypeRev: rowData.ncTypeRev,
                whoModified: rowData.whoModified,
                dateModified: rowData.dateModified,
                ncWhoResp: rowData.ncWhoResp,
                ncSupplier: rowData.ncSupplier,
                siteCode: rowData.siteCode,
                businessUnit: rowData.businessUnit,
                modLinkFrom: rowData.modLinkFrom ? rowData.modLinkFrom + ' ' + this.getPaddedSn(rowData.modLinkSn) : "",
                ncnumber: (rowData.ncnumber ? rowData.ncnumber : rowData.ncnumber),
                ncsn: rowData.ncsn,
                ncSubscriptionNcsn: rowData.ncsn,
                keyDataNcsn: rowData.ncsn,
                ncQtyNc: rowData.ncQtyNc,
                ncRecNum: rowData.ncRecNum,
                ncPn: rowData.ncPn,
                workOrder: rowData.workOrder
            });
        }
    }

    emptyHeaderInfo(): void {
        this.domain.headerInfo.set({});
    }

    getPaddedSn(ncsn: number): string {
        if (ncsn != null) {
            let padding = "00000000";
            let paddedNcsn = padding.substring(ncsn.toString().length) + ncsn;
            return paddedNcsn;
        } else {
            return "";
        }
    }

    openPopup67() {
        this.getNcPopup67Data();
    }

    updateDecimalPlace(popupObjectField) {
        if (this.popup67Obj[popupObjectField]) {
            this.popup67Obj[popupObjectField] = this.popup67Obj[popupObjectField].toFixed(1).replace(/(\.0+|0+)$/, '');
            this.popup67Obj[popupObjectField] = Number(this.popup67Obj[popupObjectField]);
        }
    }

    updateDecimalPlace2(popupObjectField) {
        if (this.popup67Obj[popupObjectField]) {
            this.popup67Obj[popupObjectField] = this.popup67Obj[popupObjectField].toFixed(2).replace(/(\.0+|0+)$/, '');
            this.popup67Obj[popupObjectField] = Number(this.popup67Obj[popupObjectField]);
        }
    }

    costOfUnitChanged() {
        if (this.popup67Obj.scrapRejectUnitCost) {
            let scrapRejectUnitCost = this.popup67Obj.scrapRejectUnitCost.toFixed(2).replace(/(\.0+|0+)$/, '');
            this.popup67Obj.scrapRejectUnitCost = Number(scrapRejectUnitCost);
        }
        if (this.popup67Obj.scrapRejectUnitCost && this.popup67Obj.scrapRejectTotalUnits) {
            this.popup67Obj.scrapRejectTotalCost = this.popup67Obj.scrapRejectUnitCost * this.popup67Obj.scrapRejectTotalUnits;
            if (this.popup67Obj.scrapRejectTotalCost) {
                this.popup67Obj.scrapRejectTotalCost = Number(this.popup67Obj.scrapRejectTotalCost);
            }
        } else if (this.popup67Obj.scrapRejectTotalCost) {
            this.popup67Obj.scrapRejectTotalCost = null;
        }
    }

    getNcPopup67Data() {
        let params: NcCostPopupRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "ncsn":         this.ncRecord.ncsn,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.nonconformanceService.getNcPopup67Data(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.popup67Obj = data.ncCostPopup;
                    this.gDllFormsRec.set(data.gDllFormsRec);
                    showModal("#popUp67Modal");
                }
            });
    }

    updateNcCostPopupData() {
        if (this.ncLineItem.popupComplete == 'F') {
            this.ncLineItem.popupComplete = 'T';
            this.dataModified();
        }
        let params = { ...this.popup67Obj };
        this.tipSharedService.angularDataService.updateNcCostPopupData(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
    }

    showInfoDrillDown(caption: string, params: InfoDrilldownRequestDTO): void {
        this.domain.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, params);
            })
    }

    clearSelectedLetterAndLine(): void {
        this.domain.currentSelectedLine = -1;
        this.domain.currentSelectedLetter = "";
    }

    getClockState(): void {
        this.tipSharedService.angularDataService.getSfeClockState().subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.sfeClockState = data.clock;
                this.domain.externalDomain.sfeClockState = data.clock;
            }
        });
    }

    updateWithNcRecord(ncRecord: Nonconform): void {
        if (ncRecord) {
            this.setHeaderInfo(ncRecord);
            let row = this.prepareNcRecord(ncRecord);
            let ncList = this.domain.getNcList();

            let selectedListRowItem = ncList.find(item => item.ncsn == ncRecord.ncsn
                && item.businessUnit == ncRecord.businessUnit);
            if (selectedListRowItem) {
                lodash.merge(selectedListRowItem, row);
                this.domain.setSelectedListRow(selectedListRowItem);
            }
              //1965958/ 230426-000638 - handle case where user open NC using link in email.
              if (this.tipSharedService.stateInfoService.getPreviousState().includes("/app/transfer")) {
                this.domain.setSelectedListRow(row);
            }
        }
    }

    prepareNcRecord(ncRecord: Nonconform): NcSQMListDTO {
        let row: NcSQMListDTO = ncRecord as NcSQMListDTO;
        row.ncDateClosed = ncRecord.ncDateCls ? frmtDateToDate(ncRecord.ncDateCls) : null;
        row.ncDateCreated = ncRecord.ncDateCreat ? frmtDateToDate(ncRecord.ncDateCreat) : null;
        row.ncNumber = ncRecord.ncnumber;
        row.ncPartNumber = ncRecord.ncPn;
        row.isNcViewOnly = false;
        row.appliesToMassProcess = this.domain.ncData()?.ncTypeObject?.appliesToMassProcess;
        row.appliesToMassReverse = this.domain.ncData()?.ncTypeObject?.appliesToMassReverse;
        return row;
    }

    /**Save custom element data in DB*/
    saveCustomElementsData(ncLetter: string, ncLine: number, updatingParentNc: boolean, docRevision?: number): Promise<void> {
        let dataToSave = this.createCustomElementDataDto();
        for (let i = 0; i < dataToSave.length; ++i) {
            dataToSave[i].docRevision = docRevision;
        }
        let ncsn = updatingParentNc ? this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncsn : this.ncRecord.ncsn;

        if (ncsn && this.domain.isCustomDataLoading() != true) {
            let params: NcCustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "ncsn":               ncsn,
                "screenName":         this.name,
                "ncLetter":           ncLetter,
                "ncLine":             ncLine
            };
            return firstValueFrom(this.nonconformanceService.saveCustomElementDataForNc(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    /**Creat custom element data dto for save request*/
    createCustomElementDataDto(): NcCustomElementDataDTO[] {
        let customElementDataDTO: NcCustomElementDataDTO[] = [];
        if (this.customElementData) {
            //TODO: Time duration element for NC
            for (var key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            // eslint-disable-next-line no-redeclare
            for (var key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data: NcCustomElementDataDTO = {};
                    data.elementId =  parseInt(key);
                    data.carryForwardData =  ((this.lookUpUIElementById &&
                        this.lookUpUIElementById.has(key)) ? tfToBoolean(this.lookUpUIElementById.get(data.elementId).carryForwardData) : null);
                    //(elementToView.carryForwardData == "T") ? true : false;
                    data.guiElementsFk = this.lookUpUIElementById.get(data.elementId).guiElementsPk;
                    switch (this.lookUpUIElementById.get(data.elementId).elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                        case 'receiverInterface':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if ((data.memoText != this.lookUpUIElementById.get(data.elementId).memoTextOriginal && !this.customElementMemoUpdating()
                                    && (!this.lookUpUIElementById.get(data.elementId).textMtsn || 'memoTextOriginal' in this.lookUpUIElementById.get(data.elementId))) || this.saveCustomDataFromOtherModule()) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById.get(data.elementId).attachmentSettings && this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData[key], true) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData.get(key)? this.frmtDateDetailedToDate( this.customElementData.get(key), true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    validateNcWorkFlowHoldStatus(ncRecord: Nonconform, serialMasterList: TraceableElementDTO[]): Promise<void> {
        if (!serialMasterList || serialMasterList.length == 0
            || this.domain.getNcType().enableNcHold == "F" || !this.domain.isNcCreating()) {
            return Promise.resolve();
        } else {
            let serialList = [];
            serialMasterList.forEach(serial => {
                if (!isNullOrEmpty(serial.serialNumber)) {
                    serialList.push(serial.serialNumber);
                }
            });
            let params: NcWorkflowHoldStatusRequestDTO = {
                "workOrder":     ncRecord.workOrder,
                "operationCode": ncRecord.operationCode,
                "stepOrder":     ncRecord.stepOrder,
                "stepOrderSub":  ncRecord.stepOrderSub,
                "serialList":    serialList,
                "moduleType":    "NC",
                "businessUnit":  this.userData.businessUnit
            };
            return this.domain.ncWorkFlowStatus.loadComponent().then(element => {
                return element.openNcWorkflowHoldStatusPrompt(params);
            })
        }
    }

    addNewNcRecord(ncRecord: Nonconform): void {
        if (ncRecord) {
            this.setHeaderInfo(ncRecord);
            let row: NcSQMListDTO = this.prepareNcRecord(ncRecord);
            let ncList = this.domain.getNcList();
            ncList.push(row);
            this.domain.setNcList(ncList);
            this.domain.currentNcRecordIndex.set(this.domain.getListGridCurrentPageResults().length - 1);
            this.domain.setSelectedListRow(row);
        }
    }

    /**Load custom element in screen */
    loadCustomElements(isFieldsReadOnly: boolean = false): Promise<void>  {
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     this.ncType.ncTypePk,
            "moduleRev":    this.ncType.typeRev,
            "moduleSn":     this.ncRecord ? this.ncRecord.ncsn : 0,
            "businessUnit": this.ncRecord ? this.ncRecord.businessUnit : "",
            "moduleName":   "NC",
            "screenName":   this.name
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.nonconformanceService.getAllCustomElements(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.customDataDivArray.set([]);
                    if (!listNullOrEmpty(data.elements)) {
                        this.hasCustomElement.set(true);
                        this.isCustomElementUpdated.set(false);
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            let newElement = this.prepareElementToDisplay(data.elements[i], isFieldsReadOnly);
                            if (newElement.carryForwardData) {
                                this.popupView.update(arr => [...arr, newElement]);
                            } else {
                                this.NCDrawerView.update(arr => [...arr, newElement]);
                            }
                            this.customDataDivArray.update(arr => [...arr, newElement.id]);
                        }
                    }
                }
            });
        }
    }

    isSegmentLabelEditAllowed(): boolean {
        return this.isFromNcUIConfig();
    }

    resetSegmentLabelEditEnabled(): void {
        this.lookUpUIElementById.forEach((element) => {
            element.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        });
    }

    /**Call this function for each custom element */
    prepareElementToDisplay(element: CustomElementDTO, isFieldsReadOnly: boolean): TipQaUiElement {
        let elementToView: TipQaUiElement = element as unknown as TipQaUiElement;
        elementToView.id = element.elementId;
        elementToView.carryForwardData = (element.carryForwardData == "T") ? true : false;
        elementToView.isRequired = element.isRequired === "T" ? true : false;

        if (this.name == "ncIdentification") {
            elementToView.isLocked = element.isLocked === "T" ? true : false;
            elementToView.canFlowOver = element.canFlowOver === "T" ? true : false;
            //copy original value for isLocked and canFlowOver
            elementToView.orignalIsLocked = element.isLocked === "T" ? true : false;
            elementToView.orignalCanFlowOver = element.canFlowOver === "T" ? true : false;
        }

        if (this.isFromNcUIConfig()) {
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.domain.updateNcType();
            };
        }
        elementToView.isRequiredIconVisible = true;
        if (this.name == "ncIdentification") {
            elementToView.isFlowOverIconVisible = true;
            elementToView.isLockIconVisible = true;
            if (elementToView.elementType === 'receiverInterface') {
                elementToView.isFlowOverIconVisible = false;
                elementToView.isRequiredIconVisible = false;
                elementToView.canFlowOver = false;
                elementToView.isRequired = false;
                elementToView.maxlength = 50;
            }
        }
        // Enable "Edit without Reversing" icon for data segments in UI Config mode (all tabs)
        if (this.isFromNcUIConfig()) {
            elementToView.isEditWithoutReversingIconVisible = true;
        }
        elementToView.mruCapable = element.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = isFieldsReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = this.isSegmentLabelEditAllowed();
        if (this.isSegmentLabelEditAllowed()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.isCustomElementUpdated.set(true);
                this.domain.updateNcType();
            };
        }
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }
        //Convert String to JSON object
        if (element.attributes) {
            let lData = JSON.parse(element.attributes);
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
        elementToView.dataSourceName = 'customElementData';
        elementToView.dataSource = this.customElementData;
        elementToView.ngChangeEvent = this.dataModified.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoFormForDataSegment.bind(this);
        elementToView.bindValue = element.elementId;
        elementToView.bindValue2 = element.elementId + 'ev2';
        elementToView.bindValue3 = element.elementId + 'ev3';
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isFieldsReadOnly);
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }

		return elementToView;
    }

    openZoomMemoFormForDataSegment: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm()?.openZoomMemoForm(element);
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        // Sync to lookUpUIElementById in case mergeUiLayout (Case 3) created a shallow-cloned
        // element for a different section — the clone shares attachmentSaveEvent (pointing back
        // to this elementToView) but is a different object in the map.
        if (this.lookUpUIElementById) {
            const lookUpEl = this.lookUpUIElementById.get(elementToView.id);
            if (lookUpEl && lookUpEl !== elementToView && lookUpEl.attachmentSettings) {
                lookUpEl.attachmentSettings.attachmentGrp = attachmentGrp;
            }
        }
        this.dataModified();
    }

    zoomMemoEvent(e: Event, element: TipQaUiElement) {
        this.openZoomMemoForm(element.dataSource[element.bindValue]);
    }

    openZoomMemoForm(text: string): void {
        this.refToMemoText = text;
        showModal("#zoomMemoForNcLetterModal");
    }

    disableIconsForViewOnlyUsers(allElements: TipQaUiElement[][]) {
        if (this.isFromNcUIConfig() && this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            allElements.forEach(elements => {
                uiLayoutUtils.disableValidationIcons(elements);
            });
        }
    }

    canEditThisRecord(record: Nonconform): boolean {
        let setup = this.domain.getNcData().ncTypeObject;
        let currentLoginId = this.userData.loginId;
        return !(record && setup && currentLoginId && record.ncStatus == 'WCL'
                && setup.restrictCls == 'T' && !this.isSameLoginIdOrValidApprGrpMember(currentLoginId, record.ncWhoResp, this.enums.MODULE_NAME.NC));
    }

    /**Get custom element data from DB */
    loadCustomElementsData(ncLetter?: string, ncLine?: number): Promise<void> {
        let elementIdList: number[] = [];
        if (this.lookUpUIElementById) {
            for (var value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId as number);
                }
            }
        }
        //No need to call if there are no custom elements in screen
        if (this.ncRecord && this.ncRecord.ncsn && !listNullOrEmpty(elementIdList)) {
            let params: NcCustomDataGetRequestDTO = {
                "elementId":    elementIdList,
                "ncsn":         this.ncRecord.ncsn,
                "screenName":   this.name,
                "ncLetter":     ncLetter,
                "ncLine":       ncLine,
                "businessUnit": this.ncRecord.businessUnit
            };
            /** Clear the custom data element values before loading them from DB and setting them. */
            this.clearCustomDataElementValues(elementIdList);
            this.domain.isCustomDataLoading.set(true);
            return firstValueFrom(this.nonconformanceService.getSavedCustomElementDataForNc(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        this.assignCustomDataToElement(data.customElementsData);
                    }
                }
                this.domain.isCustomDataLoading.set(false);
                this.refreshDataSource.update(v => v + 1);
            });
        } else {
            if (this.ncRecord && !listNullOrEmpty(elementIdList)) {
                //if we have an NC record and an elementIdList without an ncsn, we are creating a record
                //Call clearCustomDataElementValues to populate the custom data elements with their default values.
                this.clearCustomDataElementValues(elementIdList);
            }
        }
    }

    /** Clears the values for custom data elements */
    clearCustomDataElementValues(elementIdList: number[]): void {
        for (let i = 0; i < elementIdList.length; i++) {
            for (let value of this.lookUpUIElementById.values()) {
                if (elementIdList[i] == value.elementId) {
                    switch (value.elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                        case 'receiverInterface':
                            this.customElementData[elementIdList[i]] = '';
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':

                            this.customElementData[elementIdList[i]] = "";
                            if (value.attachmentSettings) {
                                value.attachmentSettings.attachmentGrp = 0;
                            }
                            break;
                        case 'number':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'timeControlled':
                            this.customElementData[elementIdList[i]] = "";
                            this.customElementData[elementIdList[i] + 'ev2'] = "";
                            this.customElementData[elementIdList[i] + 'ev3'] = "";
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement(dataFromDb: NcCustomData[], validationOnly?: boolean, moduleName?: string, isfromOtherModule?: boolean): any {
        let customElementData = validationOnly ? {} : this.customElementData;
        if (!listNullOrEmpty(dataFromDb)) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let value of this.lookUpUIElementById.values()) {
                    if (dataFromDb[i].elementId == value.elementId) {
                        switch (value.elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue? dataFromDb[i].textValue : this.lookUpUIElementById.get(dataFromDb[i].elementId).defaultSelectedOption;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    if (validationOnly) {
                                        customElementData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    } else {
                                        this.customElementMemoUpdating.set(true);
                                        if (isfromOtherModule) {
                                            this.getMemoTextByMtsnFromOtheModule(dataFromDb[i].textMtsn, moduleName).then(data => {
                                                value.memoTextOriginal = lodash.cloneDeep(customElementData[dataFromDb[i].elementId]);
                                                customElementData[dataFromDb[i].elementId] = data.text;
                                                this.customElementMemoUpdating.set(false);
                                            });
                                        } else {
                                            this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                                customElementData[dataFromDb[i].elementId] = data.text;
                                                value.memoTextOriginal = lodash.cloneDeep(customElementData[dataFromDb[i].elementId]);
                                                this.customElementMemoUpdating.set(false);
                                                this.refreshDataSource.update(v => v + 1);
                                            });
                                        }
                                        value.textMtsn = dataFromDb[i].textMtsn;
                                    }
                                } else {
                                    customElementData[dataFromDb[i].elementId] = "";
                                    value.memoTextOriginal = "";
                                }
                                if (dataFromDb[i].attachmentGrp && value.attachmentSettings) {
                                    if ( !validationOnly ) {
                                        if (isfromOtherModule) {
                                            this.copyAttachmentFromSourceModuleToDestModule(moduleName as AttachmentModuleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                                "NC", this.userData.businessUnit).then(data => {
                                                value.attachmentSettings.attachmentGrp = data;
                                            });
                                        } else {
                                            value.attachmentSettings = { ...value.attachmentSettings, attachmentGrp: dataFromDb[i].attachmentGrp };
                                        }
                                    }
                                } else if(value.attachmentSettings) {
                                    value.attachmentSettings = { ...value.attachmentSettings, attachmentGrp: dataFromDb[i].attachmentGrp };
                                }
                                break;
                            case 'number':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                customElementData[dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                customElementData[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                customElementData[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                    } else if(typeof value.elementId == "number" && this.customElementData[value.elementId] && !dataFromDb.find(item => item.elementId === value.elementId)) {
                        this.customElementData[value.elementId] = null;
                        if(value.attachmentSettings) {
                            value.attachmentSettings.attachmentGrp = 0;
                        }
                        if(value.elementType == "radiogroup") {
                            this.customElementData[ value.elementId ] = this.lookUpUIElementById.get(value.elementId).defaultSelectedOption;
                        }
                    }
                }
            }
        }
        return customElementData;
    }

    // Return memotext for mtsn from other modules
    getMemoTextByMtsnFromOtheModule(mtsn: number, moduleName: string): Promise<MemoResponseDTO> {
        let ncParams: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   moduleName,
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.nonconformanceService.getMemoText(ncParams)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn(mtsn: number): Promise<MemoResponseDTO> {
        let ncParams: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'NC',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.nonconformanceService.getMemoText(ncParams)).then(data => {
            return data ? data : null;
        });
    }

    getAttachmentSettings(isFieldsReadOnly: boolean): TipAttachmentSettings  {
        let attachmentSetting: TipAttachmentSettings = {
            "isViewOnly":          isFieldsReadOnly,
            "moduleType":          "NC",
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

    loadCustomElementsDataForValidation(ncLines: NcLineAny[]): Promise<void> {
        var promiseList = [];
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId);
                }
            }
        }
        this.customElementDataByLetter.set(new Map());
        for ( let i = 0; i < ncLines.length;i++ ) {
            let promise = this.loadCustomElementDataForLine( i, elementIdList, ncLines, ncLines[i].ncLetter, ncLines[i].lineNumber );
            promiseList.push(promise);
        }

        return Promise.all(promiseList).then(() => {
            return;
        });
    }

    loadCustomElementDataForLine(lineIndex: number, elementIdList: number[], ncLines: NcLineAny[], ncLetter: string, ncLine: number): Promise<void> {
        if ( lineIndex > -1 && ncLines.length > lineIndex && !listNullOrEmpty(elementIdList) ) {
            return this.getCustomElementsDataByLetterForValidation(elementIdList, ncLetter, ncLine);
        } else {
            return Promise.resolve();
        }
    }

    /**Get custom element data from DB */
    getCustomElementsDataByLetterForValidation(elementIdList: number[], ncLetter: string, ncLine: number): Promise<void> {
        //No need to call if there are no custom elements in screen
        if (this.ncRecord && this.ncRecord.ncsn && !listNullOrEmpty(elementIdList)) {
            let params: NcCustomDataGetRequestDTO = {
                "elementId":    elementIdList,
                "ncsn":         this.ncRecord.ncsn,
                "screenName":   this.name,
                "ncLetter":     ncLetter,
                "ncLine":       ncLine,
                "businessUnit": this.ncRecord.businessUnit
            };
            return firstValueFrom(this.nonconformanceService.getSavedCustomElementDataForNc(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.customElementsData) {
                        let customElementData = this.assignCustomDataToElement(data.customElementsData, true);
                        let key = ncLetter + (ncLine ? ncLine : '');
                        this.customElementDataByLetter.update(map => {
                            map.set(key, lodash.cloneDeep(customElementData));
                            return map;
                        });    //Key will be (ncLetter + ncLine) in Disposition and Closure screen
                    }
                }
            });
        }
    }

    isCustomElementValid(element: TipQaUiElement): void {
        let key = this.ncLineItem.ncLetter + (this.ncLineItem.lineNumber ? this.ncLineItem.lineNumber : '');
        let customElementData = this.customElementDataByLetter().get(key);
        if (element.isRequired && element.isCustomElement && customElementData && ((element.elementType == 'checkbox' && customElementData[element.bindValue] == 'F') || this.isNullOrEmpty(customElementData[element.bindValue]))) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.lang().ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.lang().ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    this.warningMessage = this.warningMessage.replace("%1%", this.lang()[element.displayLabelID]);
                }
                this.focusId = element.id as string;
            }
        } else {
            this.lookUpUIElementById.get(element.id).drawRedBorder = false;
        }
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation(): void {
        let elementSpecData: ElementSpecificDataDTO[] = [];
        for (let value of this.lookUpUIElementById.values()) {
            if (value.isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = (value.elementId) as number;
                spec.isRequired = value.isRequired ? "T" : "F";
                spec.isLocked = value.isLocked ? "T" : "F";
                spec.canFlowOver = value.canFlowOver ? "T" : "F";
                spec.segmentLabel = value.segmentLabel;
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement() && this.isCustomElementUpdated()) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          this.ncType.ncTypePk,
                "moduleRev":         this.ncType.typeRev,
                "moduleName":        "NC",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.nonconformanceService.updateRecordsToElementsRelation(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isCustomElementUpdated.set(false);
                }
            });
        }
    }

    updateCustomElementValidations(): void {
        let tmpNCDrawerView = this.originalNCDrawerView;
        if (tmpNCDrawerView) {
            let NCDrawerViewDiff = tmpNCDrawerView.filter(x => !this.NCDrawerView().includes(x));
            NCDrawerViewDiff.forEach(diffRecord => {
                if (diffRecord.elementType == "dropdown" && diffRecord.isCustomElement) {
                    this.isCustomElementUpdated.set(true);
                }
            });
        }
        this.originalNCDrawerView = [];
        this.NCDrawerView().forEach(drawerRecord => {
            this.originalNCDrawerView.push(drawerRecord);
        });
        if (this.lookUpUIElementById) {
            for (var value of this.lookUpUIElementById.values()) {
                if (value.isCustomElement) {
                    if (value.isRequired != value.forceRequired) {
                        value.isRequired = value.forceRequired;
                        this.isCustomElementUpdated.set(true);
                    }
                    if ( this.name == "ncIdentification") {
                        if (value.orignalIsLocked != value.isLocked) {
                            value.orignalIsLocked = value.isLocked;
                            this.isCustomElementUpdated.set(true);
                        }
                        if (value.orignalCanFlowOver != value.canFlowOver) {
                            value.orignalCanFlowOver = value.canFlowOver;
                            this.isCustomElementUpdated.set(true);
                        }
                    }
                }
            }
        }
    }

    addDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => {
                let findFormParams = {
                    "appliesTo": "NC"
                };
                element.showFindForm(findFormParams, false, false, false, true);
            });
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK(selectedRow: DataSegmentFindFormEvent): void {
        let selectedElements = !listNullOrEmpty(selectedRow) ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElement = lodash.cloneDeep(selectedElements[i]);
                    let newElementToAdd = this.prepareElementToDisplay(newElement, true);
                    this.NCDrawerView.update(arr => [...arr, newElementToAdd]);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement.set(true);
                    this.isCustomElementUpdated.set(true);
                    this.ncTypeSetupDomain.saveDataDisable = false;
                }
            }
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
        }
    }

    getNcTypeTaskPlanTemplates(): Promise<NcTypeTaskPlanTemplate[]> {
        const currentNcData = this.domain.getNcData();
        let request: NCTypeTaskPLanTemplateRequestDTO = {
            "ncType":           currentNcData.ncType,
            "dispositionCodes": [],
            "businessUnit":     this.userData.businessUnit
        };
        lodash.forEach(currentNcData.ncPreDispCodes, (dispCodes) => {
            request.dispositionCodes.push(dispCodes.disCode);
        });
        return firstValueFrom(this.nonconformanceService.getNcTypeTaskPlanTemplates(request))
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return [];
                } else {
                    return data.ncTypeTaskPlanTemplates;
                }
            });
    }

    getSortableOptionsProperties(view: TipQaUiElement[], updateTypeFunc: Function): TipUiSortableOptions {
        return {
            "receive":     () => {
                this.receiving.set(true);
            },
            "update": () => {
                if (this.receiving()) {
                    view.map((i)=> {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                    });
                    this.receiving.set(false);
                }
                this.updating.set(true);
            },
            "stop": () => {
                if (this.updating()) {
                    updateTypeFunc();
                }
                this.updating.set(false);
            }
        };
    }

    isNCDescriptionTaskPlanTextRequired(detailTaskPlanReq: string, disposition: string, ncTypeTaskPlanTemplates: NcTypeTaskPlanTemplate[]) {
        this.ncRecord = this.domain.getNcData().ncRecord;
        return detailTaskPlanReq === 'T' && (!this.domain.getNcType().activateTaskPlanningDis || this.domain.getNcType().activateTaskPlanningDis === 'F')
        && this.checkDispositionCodeTaskPlanRelExists(disposition, ncTypeTaskPlanTemplates) === 'T';
    }

    checkDispositionCodeTaskPlanRelExists(disposition: string, ncTypeTaskPlanTemplates: NcTypeTaskPlanTemplate[]) {
        let dispCodeRelExist = 'F';
        lodash.forEach(ncTypeTaskPlanTemplates, (property) => {
            if (lodash.get(property, "disposition") === disposition) {
                dispCodeRelExist =  'T';
            }
        });
        return dispCodeRelExist;
    }

    getDocRevision(ncLineItem: NcLineItem, ncLineList: NcLineAny[]): number {
        let docRevision = 0;
        if (ncLineItem && ncLineList) {
            for (let i = 0; i < ncLineList.length; i++) {
                if (ncLineItem.ncLetter == ncLineList[i].ncLetter && (ncLineList[i].lineNumber ? ncLineItem.lineNumber == ncLineList[i].lineNumber : true)) {
                    docRevision = ncLineList[i].revision;
                    break;
                }
            }
        }
        return docRevision;
    }

    getUserCanViewPage(normalTab: any): boolean {
        return !objectIsEmpty(normalTab) && normalTab.accessType != 'N';
    }

    checkCommonEligibilityToUpdateConfig(): boolean {
        return lodash.get(this.domain.ncTypeObject(), 'allowConfigUpdateRr', null) == 'T'
        && lodash.get(this, 'userData.businessUnitObj.materialTransaction') != 'T'
        && this.domain.ncData()?.seralized == true
        && lodash.get(this, 'userData.menuAccessMap.SNfrmSnConfiguration5.accessType', null) == 'E';
    }

    isDispositionPromptForConfigUpdate(ncLineItem: NcLineItem, dispCodeList: GDispCodes[]): boolean {
        let dispositionCode = lodash.get(ncLineItem, 'disposition');
        let dispCodeObj = dispCodeList.find(item => item.disCode == dispositionCode);
        return dispCodeObj && dispCodeObj.promptForConfigUpdate == 'T';
    }

    isEligibleToInitUpdateTC(ncLineItem: NcLineItem, dispCodeList: GDispCodes[]): boolean  {
        return this.checkCommonEligibilityToUpdateConfig()
        && ncLineItem && ncLineItem.dispPn && ncLineItem.dispPnSn
        && this.isDispositionPromptForConfigUpdate(ncLineItem, dispCodeList);
    }

    async initiateUpdateConfiguration(serialList: string[], ncPartNumber: string, subAssyPartNumber: string, subAssySerialNumber: string): Promise<void> {
        let response = await this.getUpperLevelsForUpdate(serialList, ncPartNumber, subAssyPartNumber, subAssySerialNumber);
        let upperLevels = response.upperLevels;
        let isSuccess = response.isSuccess;
        if (isSuccess) {
            if (!listNullOrEmpty(upperLevels)) {
                this.setFieldsForPopulatingUpdateTcModal(upperLevels, serialList, subAssyPartNumber, subAssySerialNumber);
            } else {
                this.domain.updateConfigFromModalPromise();
            }
        }
    }

    getUpperLevelsForUpdate(serialList: string[], ncPartNumber: string, subAssyPartNumber: string, subAssySerialNumber: string): Promise<{upperLevels: SnUpperLevel[]; isSuccess: boolean}> {
        let upperLevels = [];
        let isSuccess = false;
        let params: GetUpperLevelForUpdateFromNcRequestDTO = {
            "serialNumberList":    serialList,
            "partNumber":          ncPartNumber,
            "subAssyPartNumber":   subAssyPartNumber,
            "subAssySerialNumber": subAssySerialNumber,
            "businessUnit":        this.userData.businessUnit
        };
        return firstValueFrom(this.nonconformanceService.getUpperLevelListForUpdateFromNc(params)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                isSuccess = false;
            } else {
                upperLevels = data.snUpperLevelList;
                isSuccess = true;
            }
            return {
                "upperLevels": upperLevels,
                "isSuccess":   isSuccess
            };
        });
    }

    async setFieldsForPopulatingUpdateTcModal(upperLevels: SnUpperLevel[], serialList: string[], subAssyPartNumber: string, subAssySerialNumber: string): Promise<void> {
        let isSuccess = await this.getSnPwAdmin();
        if (isSuccess) {
            this.domain.upperLevelsForTcUpdate.set(upperLevels);
            this.domain.assignedSerialListForTcUpdate.set(serialList);
            this.domain.subAssyPartNumberForTcUpdate = subAssyPartNumber;
            this.domain.subAssySerialNumberForTcUpdate = subAssySerialNumber;
            this.domain.currentIndexOfSerialForTcUpdate = 0;
            this.domain.updateTcModalOpened.set(false);
            this.setSubAssyPartAndSerialInMessage();
            this.populateUpdateTcModal();
        }
    }

    //get SN PwAdmin Data
    getSnPwAdmin(): Promise<boolean> {
        let isSuccess = false;
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.nonconformanceService.getSnPwAdmin(params)).then(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.snPwAdmin = data.snPwadmin;
                isSuccess = true;
            }
            return isSuccess;
        });
    }

    setSubAssyPartAndSerialInMessage(): void {
        this.domain.TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL = this.lang().TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION;
        this.domain.TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL = this.domain.TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL.replace('%1%', this.domain.subAssyPartNumberForTcUpdate).replace('%2%', this.domain.subAssySerialNumberForTcUpdate);
        this.domain.REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.lang().REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION;
        this.domain.REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.domain.REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL.replace('%1%', this.domain.subAssySerialNumberForTcUpdate);
        this.domain.REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.lang().REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION;
        this.domain.REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.domain.REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL.replace('%1%', this.domain.subAssySerialNumberForTcUpdate);
        this.domain.REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.lang().REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION;
        this.domain.REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL = this.domain.REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL.replace('%1%', this.domain.subAssyPartNumberForTcUpdate).replace('%2%', this.domain.subAssySerialNumberForTcUpdate);
    }

    populateUpdateTcModal(): void {
        if (this.domain.currentIndexOfSerialForTcUpdate == this.domain.assignedSerialListForTcUpdate().length) {
            hideModal('#updateTraceableConfigModal');
            this.domain.updateConfigFromModalPromise();
        } else {
            let assignSerialNumber = this.domain.assignedSerialListForTcUpdate()[this.domain.currentIndexOfSerialForTcUpdate];
            this.domain.currentUpperLevelForTcUpdate = this.domain.upperLevelsForTcUpdate().find(item => item.ulSerialNumber == assignSerialNumber);
            if (this.domain.currentUpperLevelForTcUpdate) {
                this.refreshUpdateTraceableConfigurationModal();
                if (!this.domain.updateTcModalOpened()) {
                    this.openUpdateTcModal();
                    this.domain.updateTcModalOpened.set(true);
                }
            } else {
                this.domain.currentIndexOfSerialForTcUpdate++;
                this.populateUpdateTcModal();
            }
        }
    }

    async okClickedOnUpdateTcModal(): Promise<void> {
        if (this.isFieldsArePopulatedForAssociatedUpdateOptions()) {
            if (this.domain.updateTcModalRecord.replacePartNumber) {
                this.tipSharedService.angularDataService.addMRUEntry('partNumberMRU', this.domain.updateTcModalRecord.replacePartNumber);
            }
            let isSuccess = true;
            if (this.domain.updateTcModalRecord.updateOption != "doNotUpdate") {
                isSuccess = await this.updateTraceableConfiguration(this.domain.currentUpperLevelForTcUpdate);
            }
            if (isSuccess) {
                this.domain.currentIndexOfSerialForTcUpdate++;
                this.populateUpdateTcModal();
            }
        }
    }

    async updateTraceableConfiguration(upperLevel: SnUpperLevel): Promise<boolean> {
        let isSuccess = true;
        let params: UpdateTraceableConfigurationFromNcRequestDTO = {
            "ulsn":                upperLevel.ulsn,
            "ulRev":               upperLevel.ulRev,
            "subAssyPartNumber":   this.domain.subAssyPartNumberForTcUpdate,
            "subAssySerialNumber": this.domain.subAssySerialNumberForTcUpdate,
            "replacePartNumber":   lodash.get(this, 'domain.updateTcModalRecord.replacePartNumber'),
            "replaceSerialNumber": lodash.get(this, 'domain.updateTcModalRecord.replaceSerialNumber'),
            "ncsn":                this.domain.ncData()?.ncsn,
            "ncType":              this.domain.ncData()?.ncType,
            "ncTypeRev":           this.domain.ncData()?.ncTypeRev,
            "ncBusinessUnit":      this.domain.ncData()?.businessUnit,
            "updateOption":        lodash.get(this, 'domain.updateTcModalRecord.updateOption'),
            "businessUnit":        this.userData.businessUnit
        };
        let data = await firstValueFrom(this.nonconformanceService.updateTraceableConfigurationFromNc(params)).then(res => res);
        if (data.message) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            if (data.message == "ASSOCIATED_UPPER_LEVEL_TRACEABLE_CONFIGURATION_IS_LOCKED_AND_CANNOT_BE_UPDATED") {
                isSuccess = true;
            } else {
                isSuccess = false;
            }
        }
        return isSuccess;
    }

    refreshUpdateTraceableConfigurationModal(): void {
        this.domain.updateTcModalRecord = {};
        this.domain.updateTcModalRecord.updateOption = "removeLlSerialNumber";
    }

    isFieldsArePopulatedForAssociatedUpdateOptions(): boolean {
        let isPopulated = true;
        if (isNullOrEmptyString(this.domain.updateTcModalRecord.replaceSerialNumber) && this.isReplaceSerialNumEnabled()) {
            isPopulated = false;
            this.tipSharedService.messageDialogBoxService
                .show(this.getVariMessage("PLEASE_ENTER_A_REPLACEMENT_SERIAL_NUMBER_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => $('#replaceSerialId').trigger('focus'));
        } else if (isNullOrEmptyString(this.domain.updateTcModalRecord.replacePartNumber) && this.isReplacePartNumEnabled()) {
            isPopulated = false;
            this.tipSharedService.messageDialogBoxService
                .show(this.getVariMessage("PLEASE_ENTER_A_REPLACEMENT_PART_NUMBER_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => $('#replacePartId').trigger('focus'));
        }
        return isPopulated;
    }

    isReplaceSerialNumEnabled(): boolean {
        return this.domain.updateTcModalRecord.updateOption == "removeAndReplaceLlSerialNumber" || this.domain.updateTcModalRecord.updateOption == "removeAndReplaceLlPartAndSerialNumber";
    }

    isReplacePartNumEnabled(): boolean {
        return this.domain.updateTcModalRecord.updateOption == "removeAndReplaceLlPartAndSerialNumber" && this.domain.snPwAdmin && this.domain.snPwAdmin.allowChangeNontraceFields == 'T';
    }

    updateConfigOptionChanged(): void {
        this.domain.updateTcModalRecord.replaceSerialNumber = null;
        if (this.isReplacePartNumEnabled()) {
            this.domain.updateTcModalRecord.replacePartNumber = this.domain.subAssyPartNumberForTcUpdate;
        } else {
            this.domain.updateTcModalRecord.replacePartNumber = null;
        }
    }

    openUpdateTcModal(): void {
        showModal('#updateTraceableConfigModal');
    }

    cancelClickedOnUpdateTcModal(): void {
        this.domain.currentIndexOfSerialForTcUpdate++;
        this.populateUpdateTcModal();
    }

    getTaskPlanTemplates(disposition: string): Promise<NcTaskPlanTemplateResponseDTO[]> {
        this.ncRecord = this.domain.getNcData().ncRecord;
        let request: NcBaseDTO = {
            "ncType":       this.ncRecord.ncType,
            "disposition":  disposition,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.nonconformanceService.getTaskPlanTemplate(request))
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return [];
                } else {
                    return data.taskPlanTemplates;
                }
            });
    }

    checkIfSupplierNeeded(currentLineItem: NcLineItem, causeCodeList: GCauseCodes[], causeCodePopName: string): boolean {
        if (this.ncType.typeSrRate == 'T' && this.ncType.alwChargeSupplierCauseCode == 'F') {
            let causeCodesWithChargeSup = causeCodeList.filter(row => row.causeCode == currentLineItem[causeCodePopName] && row.chargeV == 'T');
            if (!listNullOrEmpty(causeCodesWithChargeSup) && !this.ncRecord.ncSupplier) {
                this.warningMessage = this.lang().IF_YOU_ARE_USING_A_CAUSE_CODE_THAT_HAS_CHARGE_SUPPLIER_WITH_FAILURE_SET_TO_TRUE_YOU_MUST_ENTER_A_SUPPLIER_ON_THE_IDENTIFICATION_TAB;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return true;
            }
            return false;
        }
        return false;
    }

    saveNcData(rec: Nonconform, handleValidationErrors?: Function): void {
        this.validateNcWorkFlowHoldStatus(rec, this.domain.getNcData().serialMaster).then(() => {
            this.ncRecord = rec;
            if (this.ncRecord.ncPo) {
                this.ncRecord.ncPo = (this.ncRecord.ncPo).toUpperCase();
            }
            this.ncRecord.businessUnit = this.ncRecord.businessUnit ? this.ncRecord.businessUnit : this.userData.businessUnit;
            this.ncRecord.ncType = this.ncRecord.ncType ? this.ncRecord.ncType : this.domain.getNcType().typeCode;
            this.ncRecord.ncTypeRev = this.ncRecord.ncTypeRev ? this.ncRecord.ncTypeRev : this.domain.getNcType().typeRev;

            let ncRecordParams: NcCreateAndUpdateRequestDTO = {};
            ncRecordParams.nonconformance = lodash.cloneDeep(this.ncRecord);
            let ncData = this.domain.getNcData();
            if (this.ncRecord && this.ncRecord.ncLotControlled == "T" && this.domain &&  ncData && ncData.ncStatus != "NEW") {
                ncRecordParams.isLotControlled = true;
            } else {
                ncRecordParams.isLotControlled = false;
            }

            if (this.ncRecord && this.ncRecord.ncSerials == "T" && this.domain &&  ncData && ncData.ncStatus != "NEW") {
                ncRecordParams.isSerialized = true;
            } else {
                ncRecordParams.isSerialized = false;
            }
            if (ncRecordParams.nonconformance.ncDateCreat) {
                ncRecordParams.nonconformance.ncDateCreat = dateToFrmtDateDetailed(ncRecordParams.nonconformance.ncDateCreat);
            }
            if (ncRecordParams.nonconformance.dueDate) {
                ncRecordParams.nonconformance.dueDate = dateToFrmtDate(ncRecordParams.nonconformance.dueDate);
            }

            ncRecordParams.loginId = this.userData.loginId;
            ncRecordParams.businessUnit = this.userData.businessUnit;
            ncRecordParams.isNcCreating = this.domain.isNcCreating();
            ncRecordParams.isNcUpdating = this.domain.isNcUpdating();
            ncRecordParams.isNcHoldOrRelUpdating = this.domain.isNcHoldOrRelUpdating();
            ncRecordParams.isNcTypeModified = this.domain.ncTypeModified();
            ncRecordParams.ncsn = this.ncRecord.ncsn ? this.ncRecord.ncsn : 0;

            //ncRecordParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
            ncRecordParams.serialMaster = ncData.serialMaster;

            this.nonconformanceService.saveNcIdentification(ncRecordParams)
                .subscribe(data => {
                    let message = data.message;
                    if (message) {
                        if (handleValidationErrors) {
                            handleValidationErrors(message);
                        }
                    } else {
                        this.domain.isNcUpdating.set(false);
                        if (this.ncWorkflowUpdated()) {
                            this.loadWoOperationsListIfWorkFlowUpdatedFromSFE();
                        }
                    }
                });
        }).catch(() => {});
    }

    loadWoOperationsListIfWorkFlowUpdatedFromSFE(): void {
        this.ncWorkflowUpdated.set(false);
        this.tipSharedService.appDomain.dispatchEvent("UPDATE_STEP_NC_STATUS");
    }

    setCustomElementsReadOnlyLogic(isReadOnly: boolean): void {
        if (this.lookUpUIElementById) {
            for (var value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    value.isReadOnly = isReadOnly;
                    if (value.elementType == 'attachmentbarWithTextarea' && value.attachmentSettings) {
                        value.attachmentSettings = { ...value.attachmentSettings, isViewOnly: isReadOnly };
                    }
                }
            }
        }
    }

    isMoveWcaToCls(): boolean {
        let ncType = this.domain.ncTypeObject();
        return ncType && ncType.moveCcaToCls == "T";
    }

    reassignNc(event: ReassignFindFormReassignEvent): void {
        this.reassignFindForm.unloadComponent();
        this.ncRecord = this.domain.getNcData().ncRecord;
        if (!isNullOrEmpty( this.ncRecord.ncsn)) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    event.newWhoResp,
                "supplier":                   this.ncRecord.ncSupplier,
                "siteCode":                   this.ncRecord.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  event.ccLoginId
            };
            this.nonconformanceService.validateDocumentReassignmentUser(validationParams).subscribe( data => {
                if ( data?.message ) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (!data?.valid) {
                    this.warningMessage = this.lang().INVALID_REASSIGNMENT;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let params: ReassignNcRequestDTO = {
                        "businessUnit":      this.userData.businessUnit,
                        "supplierNumber":    this.ncRecord.ncSupplier,
                        "ncsn":              this.ncRecord.ncsn,
                        "reassignComntText": event.reassignComntText ? event.reassignComntText : null,
                        "newNcWhoResp":       event.newWhoResp,
                        "isSupplier":        this.userData.restrictSupplier ? true : false,
                        "ccLoginId":         event.ccLoginId ? event.ccLoginId : ""
                    };
                    this.nonconformanceService.reassignNc(params).subscribe(data => {
                        if (data?.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            // this.updateNcRecordFieldAfterReassign(data.data.ncRecord);
                            let currentNcData = this.domain.getNcData();
                            currentNcData.ncRecord = data?.ncRecord;
                            this.domain.setNcData(currentNcData);
                            this.updateWithNcRecord(data?.ncRecord);
                            this.warningMessage = this.lang().NC_REASSIGNED_TO + " " + data?.ncRecord?.ncWhoResp;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.domain.dispatchEvent('NC_RECORD_CHANGED');
                        }
                    });
                }
            });

        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_NC_FIRST"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        this.unlockNc(this.domain.getNcData().ncsn, false, false);
    }

    cancelReassignModal(): void {
        this.reassignFindForm.unloadComponent();
        this.unlockNc(this.domain.getNcData().ncsn, false, false);
    }

    canClickDone() {
        return Boolean(this.domain.stateToReturn);
    }

    invalidGoingToStateForSFETestInspection(goingToState: string) {
        return this.domain.isShopFloorNc()
        && (!goingToState.includes("/app/shopfloorexecution/sfenonconformance") || goingToState.includes("/app/shopfloorexecution/sfenonconformance/sfenclist"));
    }

    invalidGoingToStateForSNTestInspection(goingToState: string) {
        return this.domain.stateToReturn == "/app/testinspect/testinspectcreate"
        && (!goingToState.includes("/app/nonconformance") || goingToState.includes("/app/nonconformance/nclist"));
    }

    checkBeforeGoingToTestInspection(goingToState: string): boolean {

        if (this.canClickDone() && !this.domain.isDoneButtonClicked() && this.ncRecord && this.ncRecord.ncsn
        && (this.invalidGoingToStateForSFETestInspection(goingToState) || this.invalidGoingToStateForSNTestInspection(goingToState))) {

        let message = this.getVariMessage("PLEASE_COMPLETE_THE_NONCONFORMANCE_PROCESS_BY_HITTING_DONE_BUTTON");
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
         return false;

        }

        return true;
    }

    setScreenReadOnly() {
        this.domain.dispatchEvent('SET_SCREEN_VIEW_ONLY');
    }

    showMessageBox(msg: string, modalMode: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), modalMode);
    }
    openPopup84(isScreenViewOnly: boolean, ncRecord, isRequired, letter) {
        return new Promise((resolve, reject) => {
            this.domain.popup5WhyComponent.loadComponent().then((element) => {
                let params = {
                    screenIsViewOnly : isScreenViewOnly,
                    moduleSn : ncRecord.ncsn,
                    letter : letter,
                    record : ncRecord,
                    isRequired : isRequired
                };
                element.openPopup5Why(params);
                resolve('');
             });
        });
    }

    openNcPopup(popupId: number, isScreenViewOnly: boolean, ncRecord: ExtendedNonconform, isRequired: boolean, letter: string, lineNumber: number = 0, additionalParams: PopupAdditionalParamsType) : Promise<string> {
        return new Promise((resolve, reject) => {
            this.domain.tipPopupComponent.loadComponent().then((element) => {
                let params = {
                    popupId: popupId,
                    screenIsViewOnly : isScreenViewOnly,
                    moduleSn : ncRecord.ncsn,
                    letter : letter,
                    record : ncRecord,
                    isRequired : isRequired,
                    lineNumber: lineNumber,
                    additionalParams: additionalParams ? additionalParams : {}
                };
                params.additionalParams.popupCodeSetupData = this.domain.popupCodeSetupData;
                element.openTipPopup(params);
                resolve('');
             });
        });
    }

    validateNCLineCauseCode(causeCode: string, ncCauseCodes: GCauseCodesExtended[]): boolean {
        if(!causeCode) {
            return true; //pass cause code validation when cause code is not required.
        }
        let findIndex: number = ncCauseCodes.findIndex(data => data.causeCode == causeCode && data.isItemDeleted != true);

        return findIndex != -1? true : false;
    }

    isPopupComplete(frcCmplt: string, ncLines: any, warningMessage?: string, popupId?: number): boolean {
        if(!isNullOrUndefined(popupId) && (popupId == TIP_POPUP_IDS.NC_CONCLUSION_POPUP)) {
            //* we will perform validation for this on the server.
            return true;
        }
        if (frcCmplt == 'T') {
            let incompleteLetterAndLineList = ncLines.filter(ncLine => ncLine.popupComplete == 'F')
                .map((ncLine) => {
                   if(!isNullOrUndefined(ncLine.letterAndLine) && ncLine.letterAndLine != '') {
                        return ncLine.letterAndLine;
                   } else {
                        return ncLine.ncLetter;
                   }
                });
            if (incompleteLetterAndLineList && incompleteLetterAndLineList.length > 0) {
                if (!isNullOrEmpty(warningMessage)) {
                    this.warningMessage = warningMessage;
                } else {
                    this.warningMessage = this.getVariMessage("POP_UP_INCOMPLETE_PRIOR_PROCESS");
                }
                this.warningMessage = this.warningMessage.replace("%s%", incompleteLetterAndLineList.toString());
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        return true;
    }

    getLineIfPopupDisplaysMultiTabs(popupID: number) {
        let key: string = this.getPopupNameByValue(TIP_POPUP_IDS, popupID);
        return Object.keys(REQUIRED_LINE_NUM_FOR_TIP_POPUP).includes(key) ? REQUIRED_LINE_NUM_FOR_TIP_POPUP[key] : null;
    }

    getPopupNameByValue = (myEnum: any, enumValue: number): string => {
        return Object.keys(myEnum).find(key => myEnum[key] === enumValue) as string;
    };

    populateDropdownDataForNcConclusionPop(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.modalWidth = "1150px";
        additionalParams.dropDownData = {
            "methodCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CONCLUSION_POPUP_METHOD_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "resultCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CONCLUSION_POPUP_RESULT_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "conclusionCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CONCLUSION_POPUP_CONCLUSION_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "remedialActionCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CONCLUSION_POPUP_REMEDIAL_ACTION_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
        };
    }

    populateDropdownDataForNcClosurePop4(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.dropDownData = {
            "testTypeCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CLOSURE_POPUP_4_TEST_TYPE_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "activityCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CLOSURE_POPUP_4_ACTIVITY_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "temperatureCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CLOSURE_POPUP_4_TEMPERATURE_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "faultCorrectedCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CLOSURE_POPUP_4_FAULT_CORRECTED_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc}  }),
        };
    }

    populateDropDownDataForNcCustInterface(additionalParams: PopupAdditionalParamsType) {
        additionalParams.dropDownData = {
            "endCategoryList": this.domain.popupCodeSetupData?.gDllCodes
                                        .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUST_INTERFACE_POPUP_END_CATEGORY && code.rstatus == 'A')
                                        .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "classCodeList": this.domain.popupCodeSetupData?.gDllCodes
                                        .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUST_INTERFACE_POPUP_CLASS_CODE && code.rstatus == 'A')
                                        .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "defectClassCodeList": this.domain.popupCodeSetupData?.gDllCodes
                                        .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUST_INTERFACE_POPUP_DEFECT_CLASS_CODE && code.rstatus == 'A')
                                        .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
        };
    }

    checkPopupId(typeClsPopup: number): boolean {
        if(typeClsPopup == TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64 || typeClsPopup == TIP_POPUP_IDS.NC_GENERIC_POPUP_2) {
            return true;
        }

        return false;
    }

    populateDropDownDataForNcGenericPopup1(additionalParams: PopupAdditionalParamsType) {
        additionalParams.dropDownData = {
            "environmentList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_GENERIC_POPUP_1_ENVIRONMENT && code.rstatus == 'A').map((code) => {
                return {"name": code.codeId, "description": code.codeDesc}}),
            "symptomList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_GENERIC_POPUP_1_SYMPTOM && code.rstatus == 'A').map((code) => {
                return {"name": code.codeId, "description": code.codeDesc}}),
            "manufactuerList": this.domain.manufactuerList().map(code => {
                    return {"name": code.manufacturer, "description": code.manufacturerDesc}})
        };
    }

    populateDropDownDataForNcPredisp9(additionalParams: PopupAdditionalParamsType) {
        additionalParams.dropDownData = {
            "postMortemAnalysisCodeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_9_POST_MORTEM_ANALYSIS_CODE && code.rstatus == 'A').map((code) => {
                return {"name": code.codeId, "description": code.codeDesc}}),
        };
    }

    populateDropdownDataForNcCustInterfacePopup2(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.dropDownData = {
            "endCategoryList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2_END_CATEGORY && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "classCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2_CLASS_CODE && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "clifscodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2_CLIFS_CODE && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}})
        };
    }

    //update selected row after unlock from another user.
    refreshSelectedRecord(): void {

        let self = this;
        this.domain.isRecordRefreshing.set(true);
        let ncData = this.domain.getNcData();

        let request: NonconformanceGetRequestDTO = {
            "loginId":        self.userData.loginId,
            "businessUnit":   self.userData.businessUnit,
            "ncsn":           ncData.ncRecord.ncsn,
            "ncnumber":       ncData.ncRecord.ncNumber,
            "securityGroups": this.userData.securityGroups,
            "siteCode":       this.userData.restrictSupplierSite,
            "supplierNumber": this.userData.restrictSupplier,
            "isNcViewOnly":   true,
        };

        this.nonconformanceService.getNcRecord(request)
            .subscribe(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setNcData(data);
                    this.clearSelectedLetterAndLine();
                    this.setHeaderInfo(data.ncRecord);
                    this.domain.dispatchEvent('RECORD_REFRESHED');
                }
            });

    }

    prepareAdditionalDataForFailureLevel(additionalParams: PopupAdditionalParamsType, assignedSerialNumbers: string[], selectedDefectCode: GDefectCodesExtended): void {
        additionalParams.parentNcSerialNum = assignedSerialNumbers?.length > 0 ? assignedSerialNumbers[0] : "";
        additionalParams.parentNcDefectCode = selectedDefectCode?.defectCode ? selectedDefectCode.defectCode : "";
        additionalParams.parentNcDefectCodeDesc = selectedDefectCode?.defLongDesc ? selectedDefectCode.defLongDesc : "";
    }

    populateDropdownDataForNcDisPopup7(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.dropDownData = {
            "siteCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_DISP_POPUP_7_SITE_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "inspectionCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_DISP_POPUP_7_INSPECTION_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
        };
    }

    doesPwAdminAllowEditWithoutRevese(status: string): boolean {
        return status === 'CLS' ? this.domain.getPwAdmin().alwEditWoRevCls === 'T' : this.domain.getPwAdmin().alwEditWoRev === 'T';
    }

    loadSfeQuery(workOrder: ShopFloorWorkOrderItem): void {
        // Bug 2706514 (second reopen): the SFE Nonconformance tab was showing every NCR on
        // the WO regardless of the operator's selected op step, because (a) the query only
        // filtered by WORK_ORDER + non-Void and (b) the rebuild gate only triggered on WO
        // change. Scope the query to the current op step (OpCode + StepOrder + SubStepOrder)
        // and extend the rebuild gate to react when the step changes within the same WO.
        const stepRecord = lodash.get(
            this.domain.externalDomain,
            'currentOperationInfo.woOperationStepRecord'
        );
        const opCode       = stepRecord ? stepRecord.operationCode : null;
        const stepOrder    = stepRecord && stepRecord.stepOrder    != null ? String(stepRecord.stepOrder)    : null;
        const subStepOrder = stepRecord && stepRecord.stepOrderSub != null ? String(stepRecord.stepOrderSub) : null;

        const priorStep    = lodash.get(this.domain, 'sfeOperation.woOperationStepRecord');
        const priorOpCode       = priorStep ? priorStep.operationCode : null;
        const priorStepOrder    = priorStep && priorStep.stepOrder    != null ? String(priorStep.stepOrder)    : null;
        const priorSubStepOrder = priorStep && priorStep.stepOrderSub != null ? String(priorStep.stepOrderSub) : null;

        const stepChanged = opCode !== priorOpCode
            || stepOrder !== priorStepOrder
            || subStepOrder !== priorSubStepOrder;

        if (this.domain.sfeWorkOrder != workOrder || stepChanged) {
            this.domain.sfeWorkOrder = workOrder;
            let params: QueryBuilderQueryType = {};
            const conditions: any[] = [
                {
                    "columnValue":    NC_Q_FIELD_WORK_ORDER,
                    "operationValue": "1",
                    "criteriaValue":  [ this.domain.sfeWorkOrder.workOrder ]
                },
                {
                    "columnValue":    NC_Q_FIELD_NC_STATUS,
                    "operationValue": "20",
                    "criteriaValue":  [ "VD" ]
                }
            ];

            // Only scope to the op step when one is actually selected; otherwise fall back
            // to WO-wide listing (e.g. user lands on NC tab before picking a step).
            if (stepRecord && opCode) {
                conditions.push({
                    "columnValue":    NC_Q_FIELD_OPERATION_CODE,
                    "operationValue": "1",
                    "criteriaValue":  [ opCode ]
                });
                if (stepOrder !== null) {
                    conditions.push({
                        "columnValue":    NC_Q_FIELD_STEP_ORDER,
                        "operationValue": "1",
                        "criteriaValue":  [ stepOrder ]
                    });
                }
                if (subStepOrder !== null) {
                    conditions.push({
                        "columnValue":    NC_Q_FIELD_SUB_STEP_ORDER,
                        "operationValue": "1",
                        "criteriaValue":  [ subStepOrder ]
                    });
                }
            }

            const tempCondition = { "relation": "AND", "conditions": conditions };

            params.queryType = "NC";
            params.conditions = JSON.stringify(tempCondition);
            params.ignoreSupplierRestriction = true;

            this.domain.setNcList([]);
            this.domain.setCurrentGridResults([]);
			this.domain.initGridStateInfo();
            this.domain.lastQuery = params;
        }
        this.domain.sfeOperation = this.domain.externalDomain.currentOperationInfo;
        this.domain.sfeClockState = this.domain.externalDomain.sfeClockState;
        this.domain.externalCreateFlag.set(this.domain.externalDomain.currentOperationInfo.woOperationStepRecord
            && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType == 'N'
            && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C');
    }

    loadPartNumberDetailsForChildNc(ncRecord: ExtendedNonconform): Promise<void> {
        if (ncRecord.ncPn) {
            let params: ItemMasterRequestDTO = {
                "partNumber":   ncRecord.ncPn,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.nonconformanceService.getItemMaster(params)).then(data => {
                if (data.itemMaster) {
                    this.setPartInfoFromItemMaster(ncRecord, data.itemMaster);
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    setPartInfoFromItemMaster(ncRecord: ExtendedNonconform, rec: ItemMasterDTO): void {
        ncRecord.ncBuyer = rec.partBuyer;
        ncRecord.ncPn = rec.partNumber;
        ncRecord.ncPnDesc = rec.partDesc;
        ncRecord.planner = rec.partPlanner;
        /**
         * Only if there is no workorder or receiver number or PO
         */
        if (!ncRecord.workOrder && !ncRecord.ncRecNum  && !ncRecord.ncPo) {
            ncRecord.ncPnRev = rec.partRevision;
        }
        ncRecord.ncFactoryCode = rec.factoryCode;
        ncRecord.ncCommodity = rec.commRefNum;
        ncRecord.ncModelNumber = rec.modelNumber;
        ncRecord.ncPartCriticality = rec.partCriticalityCode;
        ncRecord.partFamily = rec.partFamily;
        ncRecord.mslLevel = rec.mslLevel;
        ncRecord.unitOfMeasure = rec.unitOfMeasure;
        ncRecord.productGroup = rec.prodGroup;
        ncRecord.productSubgroup = rec.productSubgroup;
        ncRecord.ncDrawNum = rec.drawingNumber;
        ncRecord.ncPnCost = rec.partStdCost;
        if (ncRecord.ncQtyNc && ncRecord.ncPnCost) {
            ncRecord.partExtendedCost = ncRecord.ncPnCost * ncRecord.ncQtyNc;
        } else {
            ncRecord.partExtendedCost = null;
        }
        ncRecord.ncSerials = rec.traceBySerialNumber;
        if (rec.traceByLotCode == 'T' || rec.traceByHeatCode == 'T' || rec.traceByDateCode == 'T') {
            ncRecord.ncLotControlled = 'T';
        } else {
            ncRecord.ncLotControlled = 'F';
        }
    }

    saveParentNcInfo(): void {
        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {
            "parentNcData":         lodash.cloneDeep(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData),
            "ncsn":                 this.ncRecord.ncsn,
            "ncnumber":             this.ncRecord.ncnumber,
            "ncFailChain":          this.ncRecord.ncFailChain,
            "ncFailChainLvl":       this.ncRecord.ncFailChainLvl,
            "ncLineDCompSerialNum": this.ncRecord.ncLineDCompSerialNum,
            "ncLineItem":           this.ncLineItem,
            "ncLineItemOrig":       this.ncLineItemOrig,
            "ncLetter":             this.ncLineItem.ncLetter,
            "lineNumber":           this.ncLineItem.lineNumber,
            "docRevision":          this.ncLineItem.revision,
            "isTextRevised":        this.ncLineItem.isTextRevised,
            "dispMtsn":             this.ncLineItem.dispMtsn,
            "dispDescription":      this.ncLineItem.dispDescription,
            "isInvestTextRevised":  this.ncLineItem.isInvestTextRevised,
            "investigationMtsn":    this.ncLineItem.investigationMtsn,
            "ncInvestigation":      this.ncLineItem.ncInvestigation,
            "nclines":              this.domain.getNcData().nclines,
            "nclinesD":             this.domain.getNcData().nclinesD,
            "previousState":        this.tipSharedService.stateInfoService.getCurrentState(),
        }
    }

    initiateChildNcCreation(ncType: NcTypeExtDTO): void {
        this.ncData = this.domain.getNcData();
        this.ncDataCopy = lodash.cloneDeep(this.ncData);
        this.ncData.ncsn = 0;
        this.ncData.ncnumber = ncType.typeCode + "-NEW";
        this.ncData.ncStatus = "NEW";
        let newNcRecord: ExtendedNonconform = {
            "ncsn":                 0,
            "ncnumber":             ncType.typeCode + "-NEW",
            "ncType":               ncType.typeCode,
            "ncFailChain":          this.ncRecord.ncFailChain,
            "ncFailChainLvl":       this.ncRecord.ncFailChainLvl,
            "ncLocation":           this.ncRecord.ncLocation,
            "ncProject":            this.ncRecord.ncProject,
            "ncContract":           this.ncRecord.ncContract,
            "ncPriority":           this.ncRecord.ncPriority,
            "modLinkFrom":          'NC',
            "modLinkSn":            this.ncRecord.ncsn,
            "originatingWorkOrder": this.ncRecord.workOrder,
            "ncEndItemSn":          this.ncRecord.ncEndItemSn,
            // Bug 2332697: When serial number (dispPnSn) is provided from parent NC disposition,
            // set quantity to 1 since we're tracking a single serialized item.
            // This matches the serial allocation count and prevents quantity mismatch.
            "ncLotQty":             !isNullOrEmptyString(this.ncLineItem.dispPnSn) ? 1 : this.ncLineItem.lineQty,
            "ncQtyInsp":            !isNullOrEmptyString(this.ncLineItem.dispPnSn) ? 1 : this.ncLineItem.lineQty,
            "ncQtyNc":              !isNullOrEmptyString(this.ncLineItem.dispPnSn) ? 1 : this.ncLineItem.lineQty,
        };
        this.ncData.ncRecord = newNcRecord;
        this.ncData.serialMaster = [];
        if (this.ncLineItem.dispPn) {
            this.ncData.ncPn = this.ncLineItem.dispPn;
            this.ncData.ncRecord.ncPn = this.ncLineItem.dispPn;
        }
        // Bug 2332697: Only copy serial number if it has a valid non-empty value
        if (!isNullOrEmptyString(this.ncLineItem.dispPnSn)) {
            this.ncData.ncLineDCompSerialNum = this.ncLineItem.dispPnSn;
            this.ncData.ncRecord.ncLineDCompSerialNum = this.ncLineItem.dispPnSn;

            // Add serial number to serialMaster array for automatic allocation (Bug 2332697)
            // This prevents the traceability prompt from appearing on child NC by pre-populating
            // the serial number in the traceability system
            let serialMasterElement = {
                "businessUnit":              this.userData.businessUnit,
                "transactSn":                0,
                "serialNumber":              this.ncLineItem.dispPnSn,
                "dateCode":                  null,
                "heatCode":                  null,
                "lotCode":                   null,
                "quantity":                  1,
                "modLinkTransactSn":         null,
                "modLinkFrom":               null,
                "isSerialNumberTraceable":   true
            };
            this.ncData.serialMaster.push(serialMasterElement);
        }
        this.loadPartNumberDetailsForChildNc(this.ncData.ncRecord).then(() => {
            this.domain.setNcData(this.ncData);
            this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
            this.ncType = ncType;
            this.domain.setNcType(this.ncType);
            this.domain.ncTypeObject.set(this.ncType);
            this.domain.isNcCreateInit.set(true);
            this.saveParentNcInfo();
            this.domain.stateToReturn = this.tipSharedService.stateInfoService.getCurrentState();
            this.domain.childNcNotSaved.set(true);
            this.domain.isNcCreateInit.set(true);
            this.navigateToIdentification(null, true);
        });
    }

    navigateToChildNc(stateName: string): void {
	    this.domain.parentncsn = this.domain.getNcData().ncsn;
        if (!this.domain.isShopFloorNc() && this.ncLineItem.childDocNcsn) {
            this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": this.ncLineItem.childDocNcsn });
        } else if (this.ncLineItem.childDocNcsn) {
            this.navigate(['/app/shopfloorexecution/sfenonconformance/sfencidentification'], { "ncsn": this.ncLineItem.childDocNcsn });
        }
    }

    doFocus (focusId?: string) {
        if (!isNullOrEmptyString(focusId)) {
            super.doFocus(focusId);
        } else { //set focus for validation.
            super.doFocus(this.focusId);
        }
    }

    warningClickOk(): void {
        this.doFocus();
    }

    getChildNc(): Promise<void> {
        if (this.ncLineItem.childNc || !this.ncLineItem.childDocNcsn) {
            return Promise.resolve();
        }
        let params: NonconformanceGetRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "ncsn":         this.ncLineItem.childDocNcsn
        };
        return firstValueFrom(this.nonconformanceService.getNcRecord(params)).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    this.warningClickOk();
                });
            } else {
                this.ncLineItem.childNc = data.ncRecord;
                this.updateUiElementDataSource();
            }
        });
    }

    updateUiElementDataSource(): void {
        uiLayoutUtils.bindDataSourceToAllUiElements(this.combinedArrayOfAllSection(), this);
    }

    setReadOnlyFlagForSupplierRestrictedUser(): Promise<void> {
        this.domain.readOnlyForSupplierRestrictedUser.set(false);
        return new Promise((resolve, reject) => {
            let ncData = this.domain.getNcData();
            if (ncData.ncRecord && this.userData.restrictSupplier) {
                this.isValidUserForSupplierSite(ncData.ncRecord.ncSupplier, ncData.ncRecord.siteCode, this.userData.businessUnitObj.activateSupplierBySiteCode,
                    ncData.ncRecord.ncWhoResp, this.userData.businessUnit, this.enums.MODULE_NAME.NC, this.userData.loginId).then(isValid => {
                    if (!isValid) {
                        this.domain.readOnlyForSupplierRestrictedUser.set(true);
                    }
                    resolve();
                });
            } else {
                resolve();
            }
        });
    }

    ncRecordChangedEvent(): void {
        this.setReadOnlyFlagForSupplierRestrictedUser().then(() => {
            // Get current URL path directly instead of converting state
            const currentUrl = this.router.url;
            this.navigateWithReload(currentUrl, {});
        });
    }

    isPopupRequiredIdn(): boolean{
        return this.ncType?.frcCmpltIdnPop == 'T' && this.ncRecord?.ncStatus == 'NEW';
    }


    protected ensureDomainNcDataLoaded(): Promise<void> {
        // Check if data already loaded
        const ncData = this.domain.getNcData();

        // If navigated into a child NC from a parent, trust the currently loaded data.
        // selectedListRow still points to the parent NC (from the query builder selection),
        // so the ncsn comparison below would incorrectly trigger a parent NC reload
        // whenever the user switches tabs on the child NC.
        if (this.domain.parentncsn != null) {
            return Promise.resolve();
        }

        // BUG FIX: Check if we have the CORRECT record loaded, not just ANY record
        // This fixes the issue where selecting a different record in the list and then
        // navigating to a detail tab would show the previous record's data
        const selectedListRow = this.domain.getSelectedListRow();
        const hasCorrectRecordLoaded = ncData && ncData.ncRecord && ncData.ncRecord.ncsn &&
            ncData.ncRecord.ncsn === (selectedListRow?.ncsn || this.domain.headerInfo().ncsn);

        if (hasCorrectRecordLoaded) {
            // Correct data already exists
            return Promise.resolve();
        }

        // Determine which ncsn to load: prioritize selectedListRow, then headerInfo
        let ncsnToLoad = selectedListRow?.ncsn || this.domain.headerInfo().ncsn;

        // Check if we have an ncsn to load
        if (!ncsnToLoad || ncsnToLoad <= 0) {
            // No ncsn to load
            return Promise.resolve();
        }

        // Need to load data from server
        return new Promise<void>((resolve, reject) => {
            const request: NonconformanceGetRequestDTO = {
                loginId: this.userData.loginId,
                businessUnit: this.userData.businessUnit,
                ncsn: ncsnToLoad,
                securityGroups: this.userData.securityGroups,
            };

            this.nonconformanceService.getNcRecord(request).subscribe({
                next: (data) => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data);
                    }
                    resolve();
                },
                error: (err) => {
                    reject(err);
                }
            });
        });
    }
    override hasUnsavedChanges(): boolean {
        $log.info("NC hasUnsavedChanges called - isNcCreating:", this.domain.isNcCreating(), "isNcUpdating:", this.domain.isNcUpdating());

        // Check if user is currently creating or updating an NC record
        if (this.domain.isNcCreating() || this.domain.isNcUpdating()) {
            $log.info("NC has unsaved changes - creating/updating flag is true");
            return true;
        }

        // Check if form data has been modified by comparing with original copy
        if (this.domain.ncData() && this.ncDataCopy) {
            // Use lodash deep equality check to detect any changes in the data
            const hasDataChanges = !lodash.isEqual(this.domain.ncData(), this.ncDataCopy);
            $log.info("NC data comparison - hasDataChanges:", hasDataChanges);
            if (hasDataChanges) {
                $log.info("NC form has unsaved changes detected via data comparison");
                return true;
            }
        }

        return false;
    }

    override unlockRecordsOnExit(): void {
        $log.info("Unlocking NC records on confirmed exit");
        // Unlock the current NC record if it exists
        let ncData = this.domain.getNcData();
        if (ncData?.ncRecord?.ncsn && this.domain.lockedNcsn !== 0) {
            this.unlockNc(ncData.ncRecord.ncsn, true);
        }
    }
}

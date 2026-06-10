import { Injectable, signal, WritableSignal } from '@angular/core';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GRouteCode } from '../../../common/dataservice/domain/gRouteCode.model';
import { SfePwadmin } from '../../../common/dataservice/domain/sfePwadmin.model';
import { ManufacturingPlanDTO } from '../../../common/dataservice/dto/manufacturingPlanDTO.model';
import { RoutingStepRelationResponseDTO } from '../../../common/dataservice/dto/routingStepRelationResponseDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES, LOCAL_STORAGE_KEYS, MODULE_NAME } from '../../common/enums-angular';
import { TipAttachmentBarCoreComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar-core.component';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RecordLock } from 'src/sm_client/app/interfaces/RecordLock.interface';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import lodash from 'lodash';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type MdManufacturingPlanEventTypes = 'LANGUAGE_READY' |
    'UPDATE_LANG' |
    'GET_MANUFACTURING_PLAN_AUDITS' |
    'MANUFACTURING_PLAN_RECORD_CHANGED' |
    'SAVE_MANUFACTURING_PLAN_RECORD_CHANGES' |
    'CANCEL_MANUFACTURING_PLAN_RECORD_CHANGES' |
    'SEND_QB_PREP' |
    'PREP_QUERYBUILDER' |
    'MASS_UPDATE_WORK_ORDER' |
    'ROUTING_CHANGED' |
    'ROUTING_CREATE' |
    'ROUTING_SAVE' |
    'ROUTING_CHANGED' |
    'GO_TO_MFG_SPECIFIC_INSTRUCTION' |
    'APPROVAL_PARENT_RECORD_CHANGED'|
    'SET_SCREEN_VIEW_ONLY' |
    'REFRESH_RECORD' |
    'RECORD_REFRESHED';

const AP = new WeakMap();
@Injectable({
    providedIn: 'root',
})

export class MdManufacturingPlanDomain extends EventQueueService<MdManufacturingPlanEventTypes, any> implements DomainInterface, RecordLock{

    // DTOs and Data (Keep as plain objects)
    currentSelectedRecord : any;
    latestManufacturingPlan: ManufacturingPlanDTO;
    currentSelectedRecordOriginalData: ManufacturingPlanDTO;
    lastQuery: any;
    addCol: any;
    manufacturingPlanListGridData: ManufacturingPlanDTO[];
    manufacturingPlanListGridDataResult: ManufacturingPlanDTO[];
    sfeSetup: SfePwadmin;
    defaultPlanningType: any;
    planningTypeList: any[];
    planningApprovalTypeList: any[];
    planApprovalGridData: any[];
    routingData: RoutingStepRelationResponseDTO;
    summeryChanges: any[];
    selectedRouteStepForNavigationPurpose: any;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    includeAttachments: any;
    includeGraphicImage: any;
    allowedOpMethods: string[];
    mfgPlanReportOpStepGridData: any;
    selectedRouteOpSteps: any;
    mfgPlanReportOpStepGridContainer: string;
    mfgPlanReportOpStepGridGenericName: string;
    mfgPlanReportGridConfig: any;
    qfQuery: any;
    manufacturingPlanList: any;
    fromRemoveRouting: any;
    clonedRoutingData: any;
    oldRouteCode: any;
    currentSelectedRoutingOperationStep: any;
    routingList: any[];
    selectedRouting: GRouteCode | undefined;
    currentSelectedSpecificInstructionRecord: any;
    topicSubscribers: any[] = [];
    readonly recordLockModuleCode: string = MODULE_NAME.MFG;

    // UI State Signals (Boolean flags)
    recordEdited = signal<boolean>(false);
    isScreenReadOnly = signal<boolean>(false);
    newRecord = signal<boolean>(false);
    latest = signal<boolean>(false);
    planCommentsTextEdited = signal<boolean>(false);
    changeCommentsTextEdited = signal<boolean>(false);
    sfHeaderTextEdited = signal<boolean>(false);
    hideReactiveBtn = signal<boolean>(true);
    routeCodeDataLoaded = signal<boolean>(false);
    alwEditRouteInspStepOnly = signal<boolean>(false);
    mfgPlanReportOpStepGridCanEdit = signal<boolean>(false);
    displayDetail = signal<boolean>(false);
    routeScreenReadOnly = signal<boolean>(false);
    findRoutingStart = signal<boolean>(false);
    routeRecordEdited = signal<boolean>(false);
    newRouteRecord = signal<boolean>(false);
    isNew = signal<boolean>(false);
    usingChildren = signal<boolean>(false);
    isPlanUpdated = signal<boolean>(false);
    disableMfgPlanAndAssociatedScreens = signal<boolean>(false);

    // UI State Signals (Numbers)
    currentRecordIndex = signal<number>(0);
    selectedRoutingIndex = signal<number>(0);

    // UI State Signals (Strings)
    currentScreenName = signal<string>('');

    // RecordLock Interface Properties (Must remain plain for interface compatibility)
    lockedSn: number = 0;
    recordLockStatusMessage: string = '';
    lockedByOther: boolean = false;

    constructor() {
        super();
        this.clear();
    }

    clear() {
        AP.set(this, {});

        // Reset UI State Signals
        this.recordEdited.set(false);
        this.isScreenReadOnly.set(false);
        this.newRecord.set(false);
        this.latest.set(false);
        this.planCommentsTextEdited.set(false);
        this.changeCommentsTextEdited.set(false);
        this.sfHeaderTextEdited.set(false);
        this.hideReactiveBtn.set(true);
        this.routeCodeDataLoaded.set(false);
        this.alwEditRouteInspStepOnly.set(false);
        this.mfgPlanReportOpStepGridCanEdit.set(false);
        this.displayDetail.set(false);
        this.routeScreenReadOnly.set(false);
        this.findRoutingStart.set(false);
        this.routeRecordEdited.set(false);
        this.newRouteRecord.set(false);
        this.isNew.set(false);
        this.usingChildren.set(false);
        this.isPlanUpdated.set(false);
        this.disableMfgPlanAndAssociatedScreens.set(false);
        this.currentRecordIndex.set(0);
        this.selectedRoutingIndex.set(0);
        this.currentScreenName.set('');

        // RecordLock interface properties (plain assignments)
        this.lockedSn = 0;
        this.recordLockStatusMessage = '';
        this.lockedByOther = false;

        // Reset Plain Properties (DTOs and Data)
        this.currentSelectedRecord = {};
        this.currentSelectedRecordOriginalData = {};
        this.lastQuery = {};
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.manufacturingPlanListGridData = [];
        this.manufacturingPlanListGridDataResult = [];
        this.sfeSetup = {};
        this.defaultPlanningType = "";
        this.planningTypeList = [];
        this.planningApprovalTypeList = [];
        this.planApprovalGridData = [];
        this.routingData = {};
        this.summeryChanges = [];
        this.selectedRouteStepForNavigationPurpose = null;
        this.allAttachmentBarComponents = [];
        this.includeAttachments = false;
        this.includeGraphicImage = false;
        if (typeof (window.Storage) !== "undefined") {
            this.includeAttachments = window.localStorage.getItem(LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_ATTACHMENTS) && window.localStorage.getItem(LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_ATTACHMENTS) == "true" ? true : false;
            this.includeGraphicImage = window.localStorage.getItem(LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_HEADER_IMAGE) && window.localStorage.getItem(LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_HEADER_IMAGE) == "true" ? true : false;
        }
        this.allowedOpMethods = [ "I", "S" ];
        this.latestManufacturingPlan = {};
    }

    ifMfgPlanLatest() {
        let isLatest = false;
        if (this.currentSelectedRecord) {
            isLatest = this.currentSelectedRecord.planRevision == this.currentSelectedRecord.latestPlanRevision;
        }
        return isLatest;
    }

    isMfgPlanUpdated() {
        let isUpdated = false;
        if (!isObjectNullOrEmpty(this.currentSelectedRecord) && !isObjectNullOrEmpty(this.latestManufacturingPlan)) {
            isUpdated = this.currentSelectedRecord.planRevision != this.latestManufacturingPlan.latestPlanRevision
            || this.currentSelectedRecord.planApprovalStatus != this.latestManufacturingPlan.planApprovalStatus;
        }
        return isUpdated;
    }

    getDisableUpdatedPlanStatus(): boolean {
        return this.disableMfgPlanAndAssociatedScreens();
    }

    setDisableUpdatedPlanStatus(value: boolean): void {
        this.disableMfgPlanAndAssociatedScreens.set(value);
    }

    setLatestMfgPlan (latestMfgPlan: ManufacturingPlanDTO) {
        this.latestManufacturingPlan = lodash.cloneDeep(latestMfgPlan);
    }



    clearFlags() {
        this.recordEdited.set(false);
        this.newRecord.set(false);
        this.planCommentsTextEdited.set(false);
        this.changeCommentsTextEdited.set(false);
        this.sfHeaderTextEdited.set(false);
    }

    onBusinessUnitUpdated(userData: any) {
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    setScreenReadOnly(): void {
        this.dispatchEvent('SET_SCREEN_VIEW_ONLY');
    }

    resetEditFlags(): void {
        this.recordEdited.set(false);
        this.newRecord.set(false);
        this.planCommentsTextEdited.set(false);
        this.changeCommentsTextEdited.set(false);
        this.sfHeaderTextEdited.set(false);
    }

    refreshSelectedRecord(): void {
        this.dispatchEvent('REFRESH_RECORD');
    }

}

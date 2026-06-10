import { Injectable } from '@angular/core';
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

    currentSelectedRecord : any;
    latestManufacturingPlan: ManufacturingPlanDTO;
    recordEdited: boolean;
    isScreenReadOnly: boolean;
    newRecord: boolean;
    latest: boolean;
    currentRecordIndex: number;
    currentSelectedRecordOriginalData: ManufacturingPlanDTO;
    lastQuery: any;
    addCol: any;
    manufacturingPlanListGridData: ManufacturingPlanDTO[];
    manufacturingPlanListGridDataResult: ManufacturingPlanDTO[];
    sfeSetup: SfePwadmin;
    defaultPlanningType: any;
    planningTypeList: any[];
    planCommentsTextEdited: boolean;
    changeCommentsTextEdited: boolean;
    sfHeaderTextEdited: boolean;
    planningApprovalTypeList: any[];
    hideReactiveBtn: boolean;
    planApprovalGridData: any[];
    routingData: RoutingStepRelationResponseDTO;
    routeCodeDataLoaded: boolean;
    summeryChanges: any[];
    selectedRouteStepForNavigationPurpose: any;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    includeAttachments: any;
    includeGraphicImage: any;
    allowedOpMethods: string[];
    alwEditRouteInspStepOnly: boolean;
    mfgPlanReportOpStepGridData: any;
    selectedRouteOpSteps: any;
    mfgPlanReportOpStepGridCanEdit: boolean;
    mfgPlanReportOpStepGridContainer: string;
    mfgPlanReportOpStepGridGenericName: string;
    mfgPlanReportGridConfig: any;
    displayDetail: boolean;
    qfQuery: any;
    manufacturingPlanList: any;
    routeScreenReadOnly: boolean;
    findRoutingStart: boolean;
    currentScreenName: string;
    fromRemoveRouting: any;
    clonedRoutingData: any;
    routeRecordEdited: boolean;
    newRouteRecord: boolean;
    oldRouteCode: any;
    currentSelectedRoutingOperationStep: any;
    routingList: any[];
    isNew: boolean;
    selectedRouting: GRouteCode | undefined;
    selectedRoutingIndex: number;
    currentSelectedSpecificInstructionRecord: any;
    lockedSn: number;
    recordLockStatusMessage: string;
    lockedByOther: boolean;
    topicSubscribers: any[] = [];
    readonly recordLockModuleCode: string = MODULE_NAME.MFG;
    usingChildren: boolean;
    isPlanUpdated: boolean;
    disableMfgPlanAndAssociatedScreens: boolean;

    constructor() {
        super();
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.recordEdited = false;
        this.isScreenReadOnly = false;
        this.newRecord = false;
        this.latest = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.currentSelectedRecordOriginalData = {};
        this.lastQuery = {};
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.manufacturingPlanListGridData = [];
        this.manufacturingPlanListGridDataResult = [];
        this.sfeSetup = {};
        this.defaultPlanningType = "";
        this.planningTypeList = [];
        this.planCommentsTextEdited = false;
        this.changeCommentsTextEdited = false;
        this.sfHeaderTextEdited = false;
        this.planningApprovalTypeList = [];
        this.hideReactiveBtn = true;

        this.planApprovalGridData = [];
        this.routingData = {};
        this.routeCodeDataLoaded = false;

        this.summeryChanges = [];
        this.selectedRouteStepForNavigationPurpose = null;
        this.allAttachmentBarComponents = [];
        this.includeAttachments = false;
        this.includeGraphicImage = false;
        if (typeof (window.Storage) !== "undefined") {
            this.includeAttachments = window.localStorage.getItem(LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_ATTACHMENTS) && window.localStorage.getItem(LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_ATTACHMENTS) == "true" ? true : false;
            this.includeGraphicImage = window.localStorage.getItem(LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_HEADER_IMAGE) && window.localStorage.getItem(LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_HEADER_IMAGE) == "true" ? true : false;
        }
        this.alwEditRouteInspStepOnly = false;
        this.allowedOpMethods = [ "I", "S" ];
        this.lockedSn = 0;
        this.usingChildren = false;
        this.latestManufacturingPlan = {};
        this.isPlanUpdated = false;
        this.disableMfgPlanAndAssociatedScreens = false;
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
        return this.disableMfgPlanAndAssociatedScreens;
    }

    setDisableUpdatedPlanStatus(value: boolean): void {
        this.disableMfgPlanAndAssociatedScreens = value;
    }

    setLatestMfgPlan (latestMfgPlan: ManufacturingPlanDTO) {
        this.latestManufacturingPlan = lodash.cloneDeep(latestMfgPlan);
    }



    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.planCommentsTextEdited = false;
        this.changeCommentsTextEdited = false;
        this.sfHeaderTextEdited = false;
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
        this.recordEdited = false;
        this.newRecord = false;
        this.planCommentsTextEdited = false;
        this.changeCommentsTextEdited = false;
        this.sfHeaderTextEdited = false;
    }

    refreshSelectedRecord(): void {
        this.dispatchEvent('REFRESH_RECORD');
    }

}

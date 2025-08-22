// LINT_TAG A6377CAE899B75239BD799080DBE6DFCDB8628C330199106E23FB840EA57F4E3
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { SfePwadmin } from 'src/sm_client/app/common/dataservice/domain/sfePwadmin.model';
import { RecordLock } from 'src/sm_client/app/interfaces/RecordLock.interface';
import { MODULE_NAME } from 'src/sm_client/app/components/common/enums-angular';
import { DomainInterface } from "../../../interfaces/domain.interface";
export type MdRoutingDomainEventType = "ROUTING_CHANGED" | 
    "ROUTING_CHANGED_AND_GRID_UPDATED" | 
    "ROUTING_CREATE" |
    "ROUTING_SAVE"|
    'SET_SCREEN_VIEW_ONLY' | 
    'REFRESH_RECORD' | 
    'RECORD_REFRESHED';

@Injectable({
    providedIn: 'root',
})
export class MdRoutingDomain extends EventQueueService<MdRoutingDomainEventType, any> implements DomainInterface, RecordLock{
    mapSource: any;
    memoMap: Map<any, any>;
    screenIsViewOnly: boolean;
    routingList: any[];
    active: boolean;
    gridSettings: any;
    gridDataResults: any[];
    selectedRoutingIndex: number;
    selectedRouting: any;
    alwEditRouteInspStepOnly: boolean;
    allowedOpMethods: string[];
    accessType: string;
    recordEdited: boolean;
    newRecord: boolean;
    routingData: any;
    sfeSetup: SfePwadmin;
    applyOrCancelShow: boolean;
    isRouteReadOnly: boolean;
    isNew: boolean;
    userData: any;
    businessUnit: string;
    lockedSn: number;
    recordLockStatusMessage: string;
    lockedByOther: boolean;
    topicSubscribers: any[] = [];
    readonly recordLockModuleCode: string = MODULE_NAME.RO;
    usingChildren: boolean;

    constructor () {
        super();
        this.clear();
    }

    clear () {
        this.active = true;
        this.mapSource = {};
        this.memoMap = new Map();
        this.screenIsViewOnly = false;
        this.routingList = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.selectedRoutingIndex = -1;
        this.selectedRouting = null;
        this.alwEditRouteInspStepOnly = false;
        this.allowedOpMethods = [ "I", "S" ];
        this.routingData = {};
        this.emptyHeader();
        this.lockedSn = 0;
        this.usingChildren = false;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    emptyHeader() {
        this.routingData.routeCode = {
            routeCode: null,
            routeRev: null,
            routeNumber: null,
            mrpRouteRev: null,
            planNumber: null,
            routeDesc: null,
            alternate: null,
            hostOrganization: null,
            planRevision: null,
        };
    }

    // Object that holds current CA being edited/viewed as returned from the DB, plus any associated vars
    //  ie. caRecord, caTypeObject, various CALines, isCaEditing, isCaCreating, etc

    setScreenReadOnly(): void {
        this.dispatchEvent('SET_SCREEN_VIEW_ONLY');
    }

    resetEditFlags(): void {
        this.newRecord = false;
        this.recordEdited = false;
    }

    refreshSelectedRecord(): void {
        this.dispatchEvent('REFRESH_RECORD');
    }
}

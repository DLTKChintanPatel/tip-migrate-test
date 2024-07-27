// LINT_TAG A6377CAE899B75239BD799080DBE6DFCDB8628C330199106E23FB840EA57F4E3
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { SfePwadmin } from '../../../common/dataservice/domain/sfePwadmin.model';
import { AcPwadmin } from 'src/sm_client/app/common/dataservice/domain/acPwadmin.model';
import { MdPwadmin } from 'src/sm_client/app/common/dataservice/domain/mdPwadmin.model';
export type MdRoutingDomainEventType = "ROUTING_CHANGED" | "ROUTING_CHANGED_AND_GRID_UPDATED" | "ROUTING_CREATE" | "ROUTING_SAVE";

@Injectable({
    providedIn: 'root',
})
export class MdRoutingDomain extends EventQueueService<MdRoutingDomainEventType, any> implements DomainInterface{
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
    mdPwAdmin: MdPwadmin;
    fromHost: boolean;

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

}

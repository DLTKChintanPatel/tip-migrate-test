// LINT_TAG 8DEC02604C07139EB77BF5901ACF43ADAA27A2603EA3DF2D2F6D9252A3C474B3
'use strict';
import { Injectable } from "@angular/core";
import { EventQueueService } from "../../../../../appEvent/event.queue.service";
// TODO: Fix hlog import - import $log from "hlog";
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import { TipSharedService } from "../../../../../sharedTools/tipSharedService.service";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type AcSecurityGroupEventTypes = 'UPDATE_LANG' | 'RECORD_CHANGED' | 'SAVE_DATA' | 'CREATE_DATA' | 'UI_CONFIG_LANGUAGE_CHANGED';
const AP = new WeakMap();
@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupDomain extends EventQueueService<AcSecurityGroupEventTypes, any> implements DomainInterface {
    active: boolean;
    userData: any;
    queryData: any;
    securityGroupList: any[];
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: any[];
    localizationService: LocalizationService;
    saveDataWarningModalActive: boolean;
    currentSelectedRecord: any;
    viewOnly: boolean;
    orignalSelectedData: any;
    currentRecordIndex: number;
    firstLoad: any;
    screenIsViewOnly: boolean;
    startMs: number;

    constructor() {
        super();
        AP.set( this, {} );
        this.active = true;
        this.userData = {};
        this.queryData = {};
        this.securityGroupList = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.saveDataWarningModalActive = false;
        this.currentSelectedRecord = {}
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        this.active = true;
        this.userData = {};
        this.queryData = {};
        this.securityGroupList = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedRecord = {};
    }

    isLanguageEdited() {
        return this.localizationService?.edited;
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'acSecurityGroupDomain ', AP.get( this ) );
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

}

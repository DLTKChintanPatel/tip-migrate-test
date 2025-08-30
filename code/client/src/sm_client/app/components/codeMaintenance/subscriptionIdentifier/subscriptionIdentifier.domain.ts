// LINT_TAG 40A1F853AD2AFEBE10D03F11384D5997FCCAF38492E247C04DAA82A521AED9D3
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GSubscriptionIdent } from 'src/sm_client/app/common/dataservice/domain/gSubscriptionIdent.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type SubscriptionIdentifierDomainEventTypes = 'SUBSCRIPTION_IDENTIFIER_RECORD_CHANGED' | 
            'CANCEL_SUBSCRIPTION_IDENTIFIER_CHANGES' | 'CREATE_SUBSCRIPTION_IDENTIFIER_RECORD' | 
            'DELETE_SUBSCRIPTION_IDENTIFIER_RECORD' | 'SAVE_SUBSCRIPTION_IDENTIFIER_CHANGES';
const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})
export class SubscriptionIdentifierDomain extends EventQueueService<SubscriptionIdentifierDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    active: boolean;
    queryData: {includeChild: boolean, subscriptionIdent: string, subscriptionDesc: string};
    userData: {includeChild: boolean, subscriptionIdent: string, subscriptionDesc: string};
    viewOnly: boolean;
    originalGridData: GSubscriptionIdent [];
    gridSettings: {};
    currentSubscriptionIdentifierGridResults: GSubscriptionIdent [];
    currentRecordIndex: number;
    currentSelectedRecord: GSubscriptionIdent;
    dataGrid: GridComponent;
    
    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
        this.clear();
    }

    shouldClear(userData: any): boolean {
        return userData && this.businessUnit != userData.businessUnit;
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

    clearDomainFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
        this.active = true;
        this.queryData = {
            includeChild: false,
            subscriptionIdent: null,
            subscriptionDesc: null,
        }
        this.userData = {
            includeChild: false,
            subscriptionIdent: null,
            subscriptionDesc: null,
        }
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridSettings = {};
        this.currentSubscriptionIdentifierGridResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentSubscriptionIdentifierGridResults() {
        return this.currentSubscriptionIdentifierGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: GSubscriptionIdent[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentSubscriptionIdentifierGridResults(currentSubscriptionIdentifierGridResults: GSubscriptionIdent[]) {
        this.currentSubscriptionIdentifierGridResults = currentSubscriptionIdentifierGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GSubscriptionIdent) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}
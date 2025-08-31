// LINT_TAG E430E4B426973E380E4C57F1ED6D8D08DF469BD9FA25E323B43E41E13A3122F2
'use strict';
import DataSource from 'devextreme/data/data_source';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { Injectable } from '@angular/core';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type AssetInventoryEventType = "TOOL_ENTERED" | "CREATE_DATA"
    | "DELETE_DATA"
    | "CANCEL_DATA"
    | "RECORD_CHANGED"
    | "DEFAULT_UPDATE";

@Injectable({
    providedIn: "root"
})

export class AssetInventoryDomain extends EventQueueService<AssetInventoryEventType, any> implements DomainInterface {
    recordEdited: Boolean;
    newRecord: Boolean;
    saveDataDisable: Boolean;
    active: Boolean;
    viewOnly: Boolean;
    toolNum: string;
    assetListGridData: any[]; //add a type to this if possible
    originalGridData: any[]; //add a type to this if possible
    currentGridResults: any[]; //add a type to this if possible
    currentSelectedRecord: any; //add a type to this if possible
    currentRecordIndex: number;
    defaultAll: string;
    businessUnit: string;
    userData: { outEmployee: string; supplier: string; supplierList: string[]; siteCode: string; siteCodeList: string[]; stockRoomLocation: string; itemNumber: string; dateOfInventory: string; dateOfInventoryTo: string; toolOptions: string; businessUnit: string};
    mapSource: DataSource;
    
    constructor () {
        super();
        this.active = true;
        this.mapSource = null;
        this.userData = {
            "outEmployee": null,
            "supplier": null,
            "supplierList": [],
            "siteCode": null,
            "siteCodeList": [],
            "stockRoomLocation": null,
            "itemNumber": null,
            "dateOfInventory": null,
            "dateOfInventoryTo": null,
            "toolOptions": "E",
            "businessUnit": null
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return this.userData && userData && this.userData.businessUnit != userData.businessUnit;
    }

    clear () {
        this.userData = {
            "outEmployee": null,
            "supplier": null,
            "supplierList": [],
            "siteCode": null,
            "siteCodeList": [],
            "stockRoomLocation": null,
            "itemNumber": null,
            "dateOfInventory": null,
            "dateOfInventoryTo": null,
            "toolOptions": "E",
            "businessUnit": null
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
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
}

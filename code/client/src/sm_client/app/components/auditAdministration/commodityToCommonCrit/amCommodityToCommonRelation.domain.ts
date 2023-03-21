'use strict';
import $log from 'hlog';
import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';

export type AmCommodityToCommonRealtionDomainEventTypes = "";

const AP = new WeakMap();

@Injectable({ providedIn: 'root' })
export class AmCommodityToCommonRealtionDomain extends EventQueueService<AmCommodityToCommonRealtionDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    commodityGridState: any; // TODO
    commodityCritList: any[]; // TODO
    commodityList: any[]; // TODO
    commodityListForUI: GCommCode[];
    currentCommodityCodeData: GCommCode;
    currentCommodityRecordIndex: number;
    currentRecordIndex: number;
    dataGrid: GridComponent;
    memoMap: Map<any, any>;
    readOnly: boolean;
    recordEdited: boolean;
    usingChildren: boolean;
    viewOnly: boolean;
    
    constructor() {
        super();

        AP.set( this, {} );
        this.memoMap = new Map();
        this.usingChildren = false;
        this.commodityList = [];
        this.currentCommodityCodeData = {};
        this.clear();
    }

    clear () {
        AP.set( this, {} );
    }
    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }
    dumpToLog () {
        $log.info('amCommodityToCommonRelationDomain', AP.get(this));
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setCommodityList(data) { // TODO: change data type
        this.commodityList = data;
    }

    getCommodityList() {
        return this.commodityList;
    }

    setCurrentCommodityCodeData(data: GCommCode) {
        this.currentRecordIndex = this.commodityListForUI.findIndex(commodity => commodity.commRefNum === data.commRefNum);
        this.currentCommodityCodeData = data;
    }

    getCurrentCommodityCodeData() {
        return this.currentCommodityCodeData;
    }

    getCommodityListForUI() {
        return this.commodityListForUI;
    }

    setCommodityListForUI(data: GCommCode[]) {
        this.commodityListForUI = data;
    }

    clearCommodityToCommCritDomain() {
        this.commodityList = [];
        this.currentCommodityCodeData = {};
        this.currentCommodityRecordIndex = 0;
        this.commodityListForUI = [];
        this.commodityGridState = {};
    }
}
'use strict';

import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainEventTypes } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type AmCommodityToCommonRealtionDomainEventTypes = DomainEventTypes | 'COMMODITY_CHANGED' | 'STATE_LOADED';

@Injectable({ providedIn: 'root' })
export class AmCommodityToCommonRealtionDomain extends EventQueueService<AmCommodityToCommonRealtionDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    commodityGridState: any;
    commodityCritList: any[];
    commodityList: any[];
    commodityListForUI: GCommCode[];
    currentCommodityCodeData: GCommCode;
    currentCommodityRecordIndex: number;
    currentRecordIndex: number;
    dataGrid: GridComponent;
    mapSource: any;
    memoMap: Map<any, any>;
    readOnly: boolean;
    recordEdited: boolean;
    usingChildren: boolean;
    viewOnly: boolean;
    
    constructor() {
        super();
        this.clear();
    }

    clear () {
        this.mapSource = [];
        this.memoMap = new Map();
        this.usingChildren = false;
        this.commodityList = [];
        this.currentCommodityCodeData = {
            commDesc: "",
            commRefNum: "",
        };
    }

    clearCommodityToCommCritDomain() {
        this.commodityList = [];
        this.currentCommodityCodeData = {};
        this.currentCommodityRecordIndex = 0;
        this.commodityListForUI = [];
        this.commodityGridState = {};
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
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

    setCommodityList(data: any[]) {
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
}
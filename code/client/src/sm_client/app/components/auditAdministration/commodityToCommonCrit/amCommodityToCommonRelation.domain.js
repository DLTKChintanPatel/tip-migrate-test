// LINT_TAG D6D3EDEAA4ECD24DFC1A4A5AC95022D137E36B70E96F6DE3621754C5EEAB97CD
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CommodityToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.usingChildren = false;
        this.commodityList = [];
        this.currentCommodityCodeData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'amCommodityToCommonRelationDomain', AP.get( this ) );
    }

    setCommodityList(data) {
        this.commodityList = data;
    }

    getCommodityList() {
        return this.commodityList;
    }

    setCurrentCommodityCodeData(data) {
        this.currentRecordIndex = this.commodityListForUI.findIndex(commodity => commodity.commRefNum === data.commRefNum);
        this.currentCommodityCodeData = data;
    }

    getCurrentCommodityCodeData() {
        return this.currentCommodityCodeData;
    }

    getCommodityListForUI() {
        return this.commodityListForUI;
    }

    setCommodityListForUI(data) {
        this.commodityListForUI = data;
    }

    clearCommodityToCommCritDomain() {
        this.commodityList = [];
        this.currentCommodityCodeData = {};
        this.currentCommodityRecordIndex = 0;
        this.commodityListForUI = [];
        this.commodityGridState = {};
    }

    static factory () {
        return new CommodityToCommonRelationDomain();
    }
}

export default CommodityToCommonRelationDomain;
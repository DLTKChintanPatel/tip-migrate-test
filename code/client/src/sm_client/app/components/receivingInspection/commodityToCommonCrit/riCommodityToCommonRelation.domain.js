// LINT_TAG CB70A4C59722ED7373DAE04337B63C10DDE7A9E97217622FCD40AEA8BAB825A4
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CommodityToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.commodityGridState = {};
        this.usingChildren = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'riCommodityToCommonRelationDomain', AP.get( this ) );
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
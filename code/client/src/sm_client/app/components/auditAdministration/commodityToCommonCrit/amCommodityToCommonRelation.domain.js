// LINT_TAG D8320A9FC00A1F2501EE9398F855DA257AB310B7214284B423F5D3120F841E94
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CommodityToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'amCommodityToCommonRelationDomain', AP.get( this ) );
    }

    setCommodityList(data){
        this.commodityList = data;
    }

    getCommodityList(){
        return this.commodityList
    }

    setCurrentCommodityCodeData(data){
        this.currentRecordIndex = this.commodityListForUI.findIndex(commodity => commodity.commRefNum === data.commRefNum);
        this.currentCommodityCodeData = data
    }

    getCurrentCommodityCodeData(){
        return this.currentCommodityCodeData
    }

    getCommodityListForUI(){
        return this.commodityListForUI
    }

    setCommodityListForUI(data){
        this.commodityListForUI = data
    }
    
    clearCommodityToCommCritDomain(){
        this.commodityList = []
        this.currentCommodityCodeData ={};
        this.currentCommodityRecordIndex = 0
        this.commodityListForUI =[]
        this.commodityGridState = {}
    }

    static factory () {
        return new CommodityToCommonRelationDomain();
    }
}

export default CommodityToCommonRelationDomain;
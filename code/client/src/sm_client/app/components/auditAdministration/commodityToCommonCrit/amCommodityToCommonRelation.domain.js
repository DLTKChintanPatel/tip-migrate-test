// LINT_TAG F222465306FD903BD46843EDA5A0C2F8E29BCCB8DD3A6830D1E3033EED83757A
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
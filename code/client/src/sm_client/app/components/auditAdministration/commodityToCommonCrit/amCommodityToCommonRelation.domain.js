// LINT_TAG 453E86ADA83DCDE449113ADB6E29F7FA507CAC0EAF4B795EDEA418C0440A8A1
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
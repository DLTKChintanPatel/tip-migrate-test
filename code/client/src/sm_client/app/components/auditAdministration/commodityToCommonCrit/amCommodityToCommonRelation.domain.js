// LINT_TAG DED1BC97B9E6A607B04E07ECE627AAB78E569DC096431D98AEF753646E185DC2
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

    cleanDomainForCommodityToCommonCrit(){
        this.commodityList = []
        this.currentCommodityCodeData ={};
        this.currentCommodityRecordIndex = 0
        this.commodityListForUI =[]
        this.commodityGridState = {}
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
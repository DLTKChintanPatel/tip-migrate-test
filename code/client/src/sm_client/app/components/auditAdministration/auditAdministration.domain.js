
import $log from 'hlog';

const AA = new WeakMap();

class AuditAdministrationDomain {
    constructor() {
        AA.set(this, {});
        this.commodityList = []
        this.currentCommodityCodeData ={};
        this.currentCommodityRecordIndex = 0
        this.commodityListForUI =[]
        this.gridState = {}
    }

    dumpToLog() {
        $log.info('auditAdministrationDomain', AA.get(this));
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
        this.gridState = {}
    }




    static factory () {
        return new AuditAdministrationDomain();
    }
}

export default AuditAdministrationDomain

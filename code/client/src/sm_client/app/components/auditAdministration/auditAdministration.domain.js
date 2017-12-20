
import $log from 'hlog';

const AA = new WeakMap();

class AuditAdministrationDomain {
    constructor() {
        AA.set(this, {});
        // General 
        this.isProcessRelationActive = false;
        this.isCommodityRelationActive = false;

        // Commodity to Common Crit Rel
        this.commodityList = []
        this.currentCommodityCodeData ={};
        this.currentCommodityRecordIndex = 0
        this.commodityListForUI =[]
        this.commodityGridState = {}


        // Process to Common Crit Rel
        this.processList = []
        this.currentProcessCodeData ={};
        this.currentProcessRecordIndex = 0
        this.processListForUI =[]
        this.processGridState = {}
    }

    // General

    dumpToLog() {
        $log.info('auditAdministrationDomain', AA.get(this));
    }

    clearScreenFlags(){
        this.isProcessRelationActive = false;
        this.isCommodityRelationActive = false;
    }

    // Commodity to Common Crit Rel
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


    // Process to Common Crit Rel

    setProcessList(data){
        this.processList = data;
    }

    getProcessList(){
        return this.processList
    }

    setCurrentProcessCodeData(data){
        this.currentProcessCodeData = data
    }

    getCurrentProcessCodeData(){
        return this.currentProcessCodeData
    }

    getProcessListForUI(){
        return this.processListForUI
    }

    setProcessListForUI(data){
        this.processListForUI = data
    }

    cleanDomainForProcessToCommonCrit(){
        this.processList = []
        this.currentProcessCodeData ={};
        this.currentProcessRecordIndex = 0
        this.processListForUI =[]
        this.processGridState = {}
    }


    static factory () {
        return new AuditAdministrationDomain();
    }
}

export default AuditAdministrationDomain

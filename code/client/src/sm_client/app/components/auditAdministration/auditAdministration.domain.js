// LINT_TAG FB54EBCB63DBF6B7B2918A1A4DA4E4976EFFA82C25239C033A98C1BE90B00F16

import $log from 'hlog';

const AA = new WeakMap();

class AuditAdministrationDomain {
    constructor() {
        AA.set(this, {});
        // General 
        this.isProcessRelationActive = false;
        this.isCommodityRelationActive = false;
        this.isAuditTypeRelationActive = false;
        this.isPartGroupRelationActive = false;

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
        this.processGridState ={}

        // Audit Type to Common Crit Rel
        this.auditTypeList = []
        this.currentAuditTypeData ={};
        this.currentAuditTypeRecordIndex = 0
        this.auditTypeListForUI =[]
        this.auditTypeGridState = {}

        // Part Group to Common Crit Rel
        this.partGroupList = []
        this.currentPartGroupData ={};
        this.currentPartGroupRecordIndex = 0
        this.partGroupListForUI =[]
        this.partGroupGridState = {}

    }

    // General

    dumpToLog() {
        $log.info('auditAdministrationDomain', AA.get(this));
    }

    clearProcessToCommCritDomain(){
        this.processList = []
        this.currentProcessCodeData ={};
        this.currentProcessRecordIndex = 0
        this.processListForUI =[]
        this.processGridState ={}
    }

    clearCommodityToCommCritDomain(){
        this.commodityList = []
        this.currentCommodityCodeData ={};
        this.currentCommodityRecordIndex = 0
        this.commodityListForUI =[]
        this.commodityGridState = {}
    }

    clearAuditTypeToCommCritDomain(){
        this.auditTypeList = []
        this.currentAuditTypeData ={};
        this.currentAuditTypeRecordIndex = 0
        this.auditTypeListForUI =[]
        this.auditTypeGridState = {}
    }

    clearPartGroupToCommCritDomain(){
        this.partGroupList = []
        this.currentPartGroupData ={};
        this.currentPartGroupRecordIndex = 0
        this.partGroupListForUI =[]
        this.partGroupGridState = {}
    }

    clearScreenFlags(){
        this.isProcessRelationActive = false;
        this.isCommodityRelationActive = false;
        this.isAuditTypeRelationActive = false
        this.isPartGroupRelationActive = false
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

    // Audit Type to Common Crit


    setAuditTypeList(data){
        this.auditTypeList = data;
    }

    getAuditTypeList(){
        return this.auditTypeList
    }

    getCurrentAuditTypeCodeData(){
        return this.currentAuditTypeData 
    }

    setCurrentAuditTypeCodeData(data){
        this.currentAuditTypeData = data
    }

    getAuditTypeListForUI(){
        return this.auditTypeListForUI
    }

    setAuditTypeListForUI(data){
        this.auditTypeListForUI = data
    }

    cleanDomainForAuditTypeToCommonCrit(){
        this.auditTypeList = []
        this.currentAuditTypeData ={};
        this.currentAuditTypeRecordIndex = 0
        this.auditTypeListForUI =[]
        this.auditTypeGridState = {}
    }

    // Part Group to Common Crit

    setPartGroupList(data){
        this.partGroupList = data;
    }

    getPartGroupList(){
        return this.partGroupList
    }

    getCurrentPartGroupData(){
        return this.currentPartGroupData 
    }

    setCurrentPartGroupData(data){
        this.currentPartGroupData = data
    }

    getPartGroupListForUI(){
        return this.partGroupListForUI
    }

    setPartGroupListForUI(data){
        this.partGroupListForUI = data
    }

    cleanDomainForPartGroupToCommonCrit(){
        this.partGroupList = []
        this.currentPartGroupData ={};
        this.currentPartGroupRecordIndex = 0
        this.partGroupListForUI =[]
        this.partGroupGridState = {}
    }

    static factory () {
        return new AuditAdministrationDomain();
    }
}

export default AuditAdministrationDomain

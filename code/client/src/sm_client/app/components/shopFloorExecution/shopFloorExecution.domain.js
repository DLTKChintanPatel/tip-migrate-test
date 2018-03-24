'use strict';
import $log from 'hlog';

const SFE = new WeakMap();
class ShopFloorExecutionDomain {
    constructor(){
        SFE.set(this,{});
        this.isOperationAccesible = true
        this.currentOperationInfo = {};
        this.selectedWorkOrderData = {};
        this.originalOperationGridData = [] // This hold the pure data which comes from the DB (without sorting or filterting). This is needed to check prior operation are complete or not
        // this.selectedClockedListRow = null;
        // this.clockedGridResults = [];

        this.infoTI = {
            "queryType" : 'SFE_TI',
            "query" : 'getSFETraceableItemList',
            "recordIndex" : 0,
            "gridController" : "sfeListGridContainerTI",
            "gridConfig" : {},
            "gridData" : [],
            "gridContainer": 'gridContainerTI',
            "gridResults": {}
        }

        this.infoWO = {
            "queryType" : 'SFE_WO',
            "query" : 'getSFEWorkOrderList',
            "recordIndex" : 0,
            "gridController" : "sfeListGridContainerWO",
            "gridConfig" : {},
            "gridData" : [],
            "gridContainer": 'gridContainerWO',
            "gridResults": {}
        }

        this.current = this.infoWO;
        this.sfePwAdmin = {};
        this.snSetup = {};
        this.gSkillsToEmp
        this.sfeList = null;
        this.sfeInstructionData = null;
		this.sfeOperationNotesData = null;

        this.QEChoices = [];
    }

    clearDomain(){
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
    }

    clearOperationDependentData(){
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
    }

    setCurrentGridResults(results){
        this.current.gridResults = results;
    }

    getCurrentGridResults(){
        return this.current.gridResults;
    }

    // getSelectedListRow(){
    //     return this.current.selectedListRow;
    // }

    // setSelectedListRow(selectedListRow){
    //     this.current.selectedListRow = selectedListRow;
    // }

    getQueryType() {
        return this.current.queryType;
    }

    setQueryType(qt) {
        $log.info("setQueryType(): from " + this.current.queryType + " to " + qt);
        if ( qt == "SFE_WO" && this.current != this.infoWO ) {
            this.current = this.infoWO;
        }
        if ( qt == "SFE_TI" && this.current != this.infoTI ) {
            this.current = this.infoTI;
        }
    }

    setSfePwadmin(pwadmin){
        this.sfePwAdmin = pwadmin;
    }

    getSfePwadmin(){
        return this.sfePwAdmin;
    }

    setSnSetup(snSetup){
        this.snSetup = snSetup;
    }

    getSnSetup(){
        return this.snSetup;
    }

    setGSkillsToEmp(gSkillsToEmp){
        this.gSkillsToEmp = gSkillsToEmp;
    }

    getGSkillsToEmp(){
        return this.gSkillsToEmp;
    }

    setSfeInstructionData(data){
        this.sfeInstructionData = data;
    }

    getSfeInstructionData(){
        return this.sfeInstructionData;
    }

    // getSelectedClockedListRow(){
    //     return this.selectedClockedListRow;
    // }

    // setSelectedClockedListRow(selectedClockedListRow){
    //     this.selectedClockedListRow = selectedClockedListRow;
    // }

    // setClockedGridResults(results){
    //     this.clockedGridResults = results;
    // }

    // getClockedGridResults(){
    //     return this.clockedGridResults;
    // }

    setSfeOperationNotesData(data){
        this.sfeOperationNotesData = data;
    }

    getSfeOperationNotesData(){
        return this.sfeOperationNotesData;
    }

    // setCurrentOperationInfo(data){
    //     this.currentOperationInfo = data;
    // }

    // getCurrentOperationInfo(){
    //     return this.currentOperationInfo;
    // }

    static factory () {
        return new ShopFloorExecutionDomain();
    }
}

export default ShopFloorExecutionDomain;
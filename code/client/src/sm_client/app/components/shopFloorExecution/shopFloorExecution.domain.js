'use strict';
import $log from 'hlog';

const SFE = new WeakMap();
class ShopFloorExecutionDomain {
    constructor(){
        SFE.set(this,{});
        this.isOperationAccesible = true
        this.currentOperationInfo = {}

        this.infoTI = {
            "queryType" : 'TIQuery',
            "query" : 'getSFETraceableItemList',
            "recordIndex" : 0,
            "gridController" : "sfeListGridContainerTI",
            "gridConfig" : {},
            "gridData" : [],
            "gridContainer": 'gridContainerTI'
        }
    
        this.infoWO = {
            "queryType" : 'WOQuery',
            "query" : 'getSFEWorkOrderList',
            "recordIndex" : 0,
            "gridController" : "sfeListGridContainerWO",
            "gridConfig" : {},
            "gridData" : [],
            "gridContainer": 'gridContainerWO'
        }

        this.current = this.infoWO;
        this.sfePwAdmin = {};
        this.sfeList = null;
        this.operationList = null;
        this.operationRowData = null;
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
    }

    clearDomain(){
        this.operationList = null;
        this.operationRowData = null;
        this.sfeInstructionData = null;
        this.sfeOperationNotesData = null;
    }

    getQueryType() {
        return this.current.queryType;
    }

    setQueryType(qt) {
        if ( qt == "WOQuery" ) {
            this.current = this.infoWO;
        } else {
            this.current = this.infoTI;
        }
    }

    setSfePwadmin(pwadmin){
        this.sfePwAdmin = pwadmin;
    }

    getSfePwadmin(){
        return this.sfePwAdmin;
    }

    setSfeInstructionData(data){
        this.sfeInstructionData = data;
    }

    getSfeInstructionData(){
        return this.sfeInstructionData;
    }

    setSfeOperationNotesData(data){
        this.sfeOperationNotesData = data;
    }

    getSfeOperationNotesData(){
        return this.sfeOperationNotesData;
    }

    static factory () {
        return new ShopFloorExecutionDomain();
    }
}

export default ShopFloorExecutionDomain;
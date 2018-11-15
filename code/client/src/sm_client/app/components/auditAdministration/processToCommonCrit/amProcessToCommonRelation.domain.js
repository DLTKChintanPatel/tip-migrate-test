// LINT_TAG 7A8A1C58E1FB46A856852E9D85FEDB02D582FCFD246AA474F28FAABEC68B541C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProcessToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'amProcessToCommonRelationDomain', AP.get( this ) );
    }

    setProcessList(data){
        this.processList = data;
    }

    getProcessList(){
        return this.processList
    }

    getCurrentProcessCodeData(){
        return this.currentProcessData 
    }

    setCurrentProcessCodeData(data){
        this.currentRecordIndex = this.processListForUI.findIndex(audit => audit.processCode === data.processCode);
        this.currentProcessData = data
    }

    getProcessListForUI(){
        return this.processListForUI
    }

    setProcessListForUI(data){
        this.processListForUI = data
    }

    clearProcessToCommCritDomain(){
        this.processList = []
        this.currentProcessData ={};
        this.currentProcessRecordIndex = 0
        this.processListForUI =[]
        this.processGridState = {}
    }

    static factory () {
        return new ProcessToCommonRelationDomain();
    }
}

export default ProcessToCommonRelationDomain;
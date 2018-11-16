// LINT_TAG F56854922A783981548F3D2CA490687EA6A4E270A1A5135BF8ACFC2E9B60A66E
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
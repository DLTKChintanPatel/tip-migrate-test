// LINT_TAG B6E10A527789D85D0316D040B142AE57621A60E3C2CA4690707F0BF9700AB5F7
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
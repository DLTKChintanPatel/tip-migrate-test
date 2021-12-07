// LINT_TAG 4552D832CA00B2A5AE04095958C0D8C775628B6E809C40B88E2F80648FA5ECFA
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProcessToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.usingChildren = false;
        this.processList = [];
        this.currentProcessCodeData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'amProcessToCommonRelationDomain', AP.get( this ) );
    }

    setProcessList(data) {
        this.processList = data;
    }

    getProcessList() {
        return this.processList;
    }

    getCurrentProcessCodeData() {
        return this.currentProcessCodeData;
    }

    setCurrentProcessCodeData(data) {
        this.currentRecordIndex = this.processList.findIndex(audit => audit.processCode === data.processCode);
        this.currentProcessCodeData = data;
    }

    getProcessListForUI() {
        return this.processListForUI;
    }

    setProcessListForUI(data) {
        this.processListForUI = data;
    }

    clearProcessToCommCritDomain() {
        this.processList = [];
        this.currentProcessCodeData = {};
        this.currentProcessRecordIndex = 0;
        this.processListForUI = [];
        this.processGridState = {};
    }

    static factory () {
        return new ProcessToCommonRelationDomain();
    }
}

export default ProcessToCommonRelationDomain;
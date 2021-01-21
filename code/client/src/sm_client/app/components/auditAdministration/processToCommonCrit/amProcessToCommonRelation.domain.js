// LINT_TAG 68EFAF6B8C3559FA3262C0A24B6FAA10683C4E7B6D0D3553B9CC4CECE89983CE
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
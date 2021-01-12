// LINT_TAG D689CD7A1D0E55349BB364EF1D941BECF77F5F3009A3E67D70F27236B61AE99F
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
        return this.currentProcessData;
    }

    setCurrentProcessCodeData(data) {
        this.currentRecordIndex = this.processList.findIndex(audit => audit.processCode === data.processCode);
        this.currentProcessData = data;
    }

    getProcessListForUI() {
        return this.processListForUI;
    }

    setProcessListForUI(data) {
        this.processListForUI = data;
    }

    clearProcessToCommCritDomain() {
        this.processList = [];
        this.currentProcessData = {};
        this.currentProcessRecordIndex = 0;
        this.processListForUI = [];
        this.processGridState = {};
    }

    static factory () {
        return new ProcessToCommonRelationDomain();
    }
}

export default ProcessToCommonRelationDomain;
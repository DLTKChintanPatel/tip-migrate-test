// LINT_TAG 565394787C35559087FF536F4AD2B940960A2C4364D7A502739276C54D4AFA35
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class traceableElementTransactionsDomain {
    constructor() {
        AP.set( this, {} );
        this.templateNameDataEdited = false;
        this.caCodeDataEdited = false;
        this.queryObject = {};

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.newRecord = false;
        // this.recordCreationInProcess = false;

        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.siteCodeList = [];
        this.gridSettings = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'traceableElementTransactionsDomain ', AP.get( this ) );
    }

    static factory() {
        return new traceableElementTransactionsDomain();
    }
}

export default traceableElementTransactionsDomain;

// LINT_TAG 67E94CD1EA776ABEB32B0CBB98BB6E3FDC570CB67BD87DDC3E70A0BC26D6FAA8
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

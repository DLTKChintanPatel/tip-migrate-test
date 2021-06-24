// LINT_TAG 319A58EC628E61929A37B5F8F6B2348836B5FC18325A357DE3DEF642A3B66855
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
        this.allAttachmentBarSettings = [];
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

// LINT_TAG 672B12A919CB4E51B1F6127898D427DCE15BC2DF6A409592DDD5D8E142250FBF
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class viewTransactionsDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.pwAdmin = {};
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.viewTransactionsListGridData = [];
        this.viewTransactionsListGridDataResult = [];
    }

    dumpToLog () {
        $log.info( 'viewTransactionsDomain ', AP.get( this ) );
    }

    static factory () {
        return new viewTransactionsDomain();
    }
}

export default viewTransactionsDomain;

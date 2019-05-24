// LINT_TAG 4AC9CFFE95D57BF982A8B1ED1F217663CFFE8253F74B034A4FDF72F0E50C5001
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
        this.addCol = {showLine: {'val': true, 'display': 'ACTIVE'}};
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

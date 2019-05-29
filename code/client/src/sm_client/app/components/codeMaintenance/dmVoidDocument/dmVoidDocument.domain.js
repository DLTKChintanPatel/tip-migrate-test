// LINT_TAG 9D9C536959AA94D904C9035833ED2E405032879B61CD5D1302D288E8AD2F2F45
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmVoidDocumentDomain {
    constructor() {
        AP.set( this, {} );
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.VoidDocumentList = [];
        this.queryData = {};
        this.dmTypeList = [];
        this.currentGridDataResults = [];
        this.dmTypeCodeList = [];
    }

    dumpToLog () {
        $log.info( 'dmVoidDocumentDomain ', AP.get( this ) );
    }

    static factory() {
        return new dmVoidDocumentDomain();
    }
}

export default dmVoidDocumentDomain;
// LINT_TAG 27538B1AC8065C809A244DD3982A9943E5B5A1FFBDC1AA1D8E9EF5C608453874
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmVoidDocumentDomain{
    constructor(){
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
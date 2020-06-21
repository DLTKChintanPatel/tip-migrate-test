// LINT_TAG 5D756D89F599364860EA3EB21C9AB9928E31A8F94D17C763FB2D42C9225F9D29
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class traceableElementTransactionsDomain{
    constructor(){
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

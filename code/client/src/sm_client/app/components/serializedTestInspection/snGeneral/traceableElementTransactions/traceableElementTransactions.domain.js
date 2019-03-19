// LINT_TAG B132B341BF135426090AAC9D9C7B038864AE295CDD9D2AF5D8607764027E70EA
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
        // this.recordCreationInProcess = false;

        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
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

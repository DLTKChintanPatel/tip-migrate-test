'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class OperationToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
       
    }

    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'operationToCommonRelationDomain ', AP.get( this ) );
    }    

    static factory () {
        return new OperationToCommonRelationDomain();
    }
}

export default OperationToCommonRelationDomain;
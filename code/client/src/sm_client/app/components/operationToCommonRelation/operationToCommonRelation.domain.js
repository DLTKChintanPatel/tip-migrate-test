// LINT_TAG BDD6D487CE4AE355B0554DCFEEF8EC175FB77F7C4FE40431FF7D1404490E80B5
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class OperationToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryObject = {};
        this.gridSettings = {};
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

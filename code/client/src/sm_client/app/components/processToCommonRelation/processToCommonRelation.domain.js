// LINT_TAG 93AEC91DAE34F7A8F5EDA4E0D5D1253BEA222DBEC3D460CB1E11662C1472C9D7
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProcessToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.usingChildren = false;
    }

    clear () {
        AP.set( this, {} );
        this.usingChildren = false;
    }

    dumpToLog () {
        $log.info( 'processToCommonRelationDomain ', AP.get( this ) );
    }

    static factory () {
        return new ProcessToCommonRelationDomain();
    }
}

export default ProcessToCommonRelationDomain;
// LINT_TAG 62BC6DB143CCDEDE3DB0E836C55DE44B4708509D5BE0A5ED1B7B703B020B159A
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
        this.usingChildren = false;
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

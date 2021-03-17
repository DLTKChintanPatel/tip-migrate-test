// LINT_TAG 1F2AA793384AABAFF299EC47A9BF474CC76B070147A92FAF2A2F30E29EF5F107
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class OperationToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.queryObject = {};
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

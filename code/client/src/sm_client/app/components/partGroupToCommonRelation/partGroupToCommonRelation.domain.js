// LINT_TAG 72B536F61DC0ED61631A6CA41383212751ECF4DD1E367698104ABA03C7378270
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PartGroupToCommonRelationDomain {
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
        $log.info( 'partGroupToCommonRelationDomain', AP.get( this ) );
    }

    static factory () {
        return new PartGroupToCommonRelationDomain();
    }
}

export default PartGroupToCommonRelationDomain;

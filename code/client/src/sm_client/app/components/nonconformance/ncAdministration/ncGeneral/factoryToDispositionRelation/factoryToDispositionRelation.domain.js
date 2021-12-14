// LINT_TAG C057D7B6C3272FBA53DC58C71D98544A467E3A27E3859C360E70F5A5D663DBE3
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class factoryToDispositionRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.factoryList = [];
        this.originalGridData = [];
        this.usingChildren = false;
        this.selectedFactory = null;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'factoryToDispositionRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new factoryToDispositionRelationDomain();
    }
}

export default factoryToDispositionRelationDomain;
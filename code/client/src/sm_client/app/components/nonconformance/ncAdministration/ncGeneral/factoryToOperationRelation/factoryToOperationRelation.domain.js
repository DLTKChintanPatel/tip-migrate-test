// LINT_TAG 93A256A756126E02EECB9DADB6D926A6252548AE9079886274A81CE0D7C51BFB
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class factoryToOperationRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.factoryList = {};
        this.originalGridData = [];
        this.gridSettings = {};
        this.mapSourceGridData = [];
        this.selectedFactoryIndex = -1;
        this.selectedFactory = null;
        this.recordEdited = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'factoryToOperationRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new factoryToOperationRelationDomain();
    }
}

export default factoryToOperationRelationDomain;
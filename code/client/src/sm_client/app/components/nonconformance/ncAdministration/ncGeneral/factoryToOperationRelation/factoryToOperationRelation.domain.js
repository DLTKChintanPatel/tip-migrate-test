// LINT_TAG 939D2749D97E52FF0C01B7A5FB64165600DFE323EED4A11E152D4D7094706D98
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
        this.gridDataResults = [];
        this.selectedFactoryIndex = -1;
        this.selectedFactory = null;
        this.recordEdited = false;
        this.usingChildren = false;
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
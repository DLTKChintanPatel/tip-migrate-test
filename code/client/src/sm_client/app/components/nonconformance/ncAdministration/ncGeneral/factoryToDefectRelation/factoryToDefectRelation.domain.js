// LINT_TAG 264E7AD3E57451A4F2EBDF7FC30C4814BA065A5121C40B29A8672AFF718EE1C4
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class factoryToDefectRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.originalGridData = {};
        this.gridSettings = {};
        this.mapSourceGridData = [];
        this.selectedFactoryIndex = -1;
        this.selectedFactory = null;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'factoryToDefectRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new factoryToDefectRelationDomain();
    }
}

export default factoryToDefectRelationDomain;
// LINT_TAG F37A880D019C4BB66F38056F6B818048979D9B636F8847C3EDF106E3C922D3AF
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class defectToFactoryRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.defectList = {};
        this.selectedDefectIndex = -1;
        this.selectedDefect = null;
        this.originalGridData = [];
        this.gridSettings = {};
        this.mapSourceGridData = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'defectToFactoryRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new defectToFactoryRelationDomain();
    }
}

export default defectToFactoryRelationDomain;
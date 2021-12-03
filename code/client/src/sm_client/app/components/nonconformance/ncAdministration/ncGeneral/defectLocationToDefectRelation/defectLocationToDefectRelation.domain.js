// LINT_TAG 4CA2A5C932C0E676E80FA43B8ADE2BB9364FE079A8B730CAE169ABD1F93530E
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class defectLocationToDefectRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.defectLocationList = {};
        this.usingChildren = false;
        this.selectedDefectLocation = null;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'defectLocationToDefectRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new defectLocationToDefectRelationDomain();
    }
}

export default defectLocationToDefectRelationDomain;
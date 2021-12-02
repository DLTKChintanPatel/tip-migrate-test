// LINT_TAG ADC6EFF6BC4A048889653132F0FE94FA5F3A3CCAF9E8CA3E30A8E8C642328BC3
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
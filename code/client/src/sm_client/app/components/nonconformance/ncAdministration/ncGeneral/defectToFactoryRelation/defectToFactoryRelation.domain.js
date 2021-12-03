// LINT_TAG 3AF3813B8D0EEA7649D7D2F273D5C3F665DED1912DAF0CE84080723EC547B8C7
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
        this.gridDataResults = [];
        this.recordEdited = false;
        this.usingChildren = false;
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
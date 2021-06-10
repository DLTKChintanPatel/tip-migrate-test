// LINT_TAG 86BDE92543441763B7C46FB71C82B9069F0A4E9A2B1B1553C889FF76C45632F4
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
        this.recordEdited = false;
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
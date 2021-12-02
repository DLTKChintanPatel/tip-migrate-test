// LINT_TAG 92D8BF908491FD756E24E82ACE02AD8FD8A1CBD5DCD7725B1472967040116A9E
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
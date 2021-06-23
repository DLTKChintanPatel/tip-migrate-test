// LINT_TAG DBB156528C0ED6ACDA1AC97745B70303521EEC22595BEFC60E7828671FAF638D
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
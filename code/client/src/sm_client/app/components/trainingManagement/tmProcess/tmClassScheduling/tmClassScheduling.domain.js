// LINT_TAG ED1D087CF409EF53069233FDA3521C539CA029D51F5B20F5142BC56B93840800
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class tmClassSchedulingDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.originalRecord = {};
        this.currentGridResults = [];
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    setCurrentModified () {
        $log.info( "setCurrentModified" );
        this.currentModified = true;
    }

    getCurrentModified () {
        return this.currentModified;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'tmClassSchedulingDomain ', AP.get( this ) );
    }

    static factory () {
        return new tmClassSchedulingDomain();
    }
}

export default tmClassSchedulingDomain;

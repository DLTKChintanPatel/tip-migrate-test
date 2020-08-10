// LINT_TAG F9D02A4FF64BFA1C2112564E285F62F1BC55D756EB8E4D04BC455796CD0B21BD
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
        this.deselectAll = false;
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

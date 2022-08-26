// LINT_TAG E029B5774FFE480C71A97AC9E0B2A01A747C682381A6A302C3D27E51491437EE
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
        this.allAttachmentBarSettings = [];
        this.deptNumList = [];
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

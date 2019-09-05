// LINT_TAG 781132D27C43EF1A14C8A0B755472319026A2FD7B7883D5DEE6D2BABE22EDC65
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class GTMasterDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedRecord = [];
        this.activeRecords = true;
        this.isGtMasterRecReadOnly = false;
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
        this.isGtMasterRecReadOnly = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.commentUpdated = false;
        this.attachmentUpdated = false;
        this.saveDataDisable = true;
        if ( this.gtMaster ) {
            this.gtMaster.isInitilized = false;
        }
    }

    setGtType ( type ) {
        this.gtType = type;
    }

    getGtType() {
        return this.gtType;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'GTMasterDomain ', AP.get( this ) );
    }

    static factory () {
        return new GTMasterDomain();
    }
}

export default GTMasterDomain;
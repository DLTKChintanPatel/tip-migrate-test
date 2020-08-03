// LINT_TAG FE6A049B8B188D801C079D50B56D4F168E5461824942DCFC99A62ECBA556A1CC
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class tmPersonnelMasterDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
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
        $log.info( 'tmPersonnelMasterDomain ', AP.get( this ) );
    }

    static factory () {
        return new tmPersonnelMasterDomain();
    }
}

export default tmPersonnelMasterDomain;

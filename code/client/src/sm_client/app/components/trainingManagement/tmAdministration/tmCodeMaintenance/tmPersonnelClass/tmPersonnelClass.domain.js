// LINT_TAG EBCFC07F723C2FD22FFA9B0780E6E2184675C6A7680E0DA35B0340D8DDDD3658
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmPersonnelClassDomain {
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

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'TmPersonnelClassDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmPersonnelClassDomain();
    }
}

export default TmPersonnelClassDomain;
// LINT_TAG 3A579B0F628AF5482B78491F50A76DE4D31009C4AEFB1E999F9693F4BACBC9B0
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
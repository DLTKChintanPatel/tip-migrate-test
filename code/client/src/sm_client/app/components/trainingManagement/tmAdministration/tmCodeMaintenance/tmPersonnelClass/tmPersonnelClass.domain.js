// LINT_TAG 1572A6DA37E14A1990151EF7D612228206559603C05BAB480AB14407452CA823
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
        this.usingChildren = false;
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
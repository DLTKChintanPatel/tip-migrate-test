// LINT_TAG BBF75A826BF5D965A42DA064A9DF02BD5FBBC478D75445FEC9E37B112AA66271
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmPersonnelTypeDomain {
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
        $log.info( 'TmPersonnelTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmPersonnelTypeDomain();
    }
}

export default TmPersonnelTypeDomain;
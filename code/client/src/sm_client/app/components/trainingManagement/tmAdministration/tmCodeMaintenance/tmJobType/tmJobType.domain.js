// LINT_TAG CB68905083C15DA8D3A477FD9DFBFAF48954E6FA4BA5FED37467F5979E9DF44D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmJobTypeDomain {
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
        $log.info( 'TmJobTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmJobTypeDomain();
    }
}

export default TmJobTypeDomain;
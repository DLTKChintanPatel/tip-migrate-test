// LINT_TAG 52592757506D7165BBB6C6FE2B9A12A41517E3792FF80535A3198B3B3ADECB99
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
        $log.info( 'TmJobTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmJobTypeDomain();
    }
}

export default TmJobTypeDomain;
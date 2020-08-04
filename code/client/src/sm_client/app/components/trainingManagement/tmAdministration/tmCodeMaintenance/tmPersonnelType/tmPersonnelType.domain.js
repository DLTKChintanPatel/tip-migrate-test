// LINT_TAG 689803BB7398BD0D8B02740F20C423D4936335BEA1F78C217AFAC84C957F5177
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
// LINT_TAG 29016E4719CACF690F098736664F5522808F7F371D2D441198C84D00ADA7F453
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
        $log.info( 'TmPersonnelTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmPersonnelTypeDomain();
    }
}

export default TmPersonnelTypeDomain;
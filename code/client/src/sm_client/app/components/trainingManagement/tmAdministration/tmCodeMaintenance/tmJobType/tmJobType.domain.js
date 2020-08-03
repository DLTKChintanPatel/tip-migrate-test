// LINT_TAG 14C77618F74512B6328554D687AF985D6ADFC92BECE66919110384843A7597A6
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
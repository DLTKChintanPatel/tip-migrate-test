// LINT_TAG 7218DDAD22454C3F34B1B33ACB0AB3550D9B8F3B915422F613A4F8183DD0313D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmTrainingMethodDomain {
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
        $log.info( 'TmTrainingMethodDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmTrainingMethodDomain();
    }
}

export default TmTrainingMethodDomain;
// LINT_TAG EE9D045D79093EF1990C9B2C440112581A4C872BA756D45C57A5A19431D9B0E1
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CorrectiveActionCodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
    }

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited(){
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel(){
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'CorrectiveActionCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CorrectiveActionCodeDomain();
    }
}

export default CorrectiveActionCodeDomain;
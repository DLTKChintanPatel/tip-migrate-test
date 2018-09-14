// LINT_TAG C15B4D477722942818898590E0D8CEF9AA11D2F12B187D8629FDF8B606B6CA00
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CauseCodeDomain {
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
        $log.info( 'causeCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CauseCodeDomain();
    }
}

export default CauseCodeDomain;
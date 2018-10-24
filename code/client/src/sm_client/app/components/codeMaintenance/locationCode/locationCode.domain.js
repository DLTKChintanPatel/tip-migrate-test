// LINT_TAG 3BF39B6CB78266095AD6CE24E1D4B57EFDFD2FB23DAE41D0F32CE2E666917824
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class locationCodeDomain {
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
        $log.info( 'locationCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new locationCodeDomain();
    }
}

export default locationCodeDomain;

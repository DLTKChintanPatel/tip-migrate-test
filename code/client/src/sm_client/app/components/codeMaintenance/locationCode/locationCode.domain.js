// LINT_TAG 14684E7F4F766965332E44A27BA2259C9A4A74F38A7216B9233ED33C290AF294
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

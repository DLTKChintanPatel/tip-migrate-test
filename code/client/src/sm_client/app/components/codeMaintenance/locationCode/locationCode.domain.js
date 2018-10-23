// LINT_TAG 15995E166540F60E06C36BA4FB47F6B16700140335D92997FAE7133535B0A4E1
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

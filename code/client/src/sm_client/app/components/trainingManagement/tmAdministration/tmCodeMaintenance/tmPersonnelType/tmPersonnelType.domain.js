// LINT_TAG 62D579CE3F4B177BF7C30026EE7341CD5C8817C3B9113B7E947729078F0E2AA9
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
        $log.info( 'TmPersonnelTypeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new TmPersonnelTypeDomain();
    }
}

export default TmPersonnelTypeDomain;
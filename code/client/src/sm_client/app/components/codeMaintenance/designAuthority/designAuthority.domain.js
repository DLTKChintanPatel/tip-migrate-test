// LINT_TAG D60E88163EEB51D8C34F6A68DA47E3BEFBA8E4C9171F60E88610C7319D8A5F2E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DesignAuthorityDomain {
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
        $log.info( 'DesignAuthorityDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DesignAuthorityDomain();
    }
}

export default DesignAuthorityDomain;
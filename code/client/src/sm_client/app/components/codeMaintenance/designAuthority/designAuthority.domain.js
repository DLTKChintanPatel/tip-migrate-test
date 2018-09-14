// LINT_TAG 6DF3F0FA2E2E25E09E289CBF434E62A2D0CB99717C076DF81264EDAED6042A57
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
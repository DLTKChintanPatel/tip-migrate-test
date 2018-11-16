// LINT_TAG 6E77247E1BA96D8DC14145E1A135AFBA51242B4360F92145421EFA3F357F86A8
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
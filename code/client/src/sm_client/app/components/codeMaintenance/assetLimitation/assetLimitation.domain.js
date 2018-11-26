// LINT_TAG 1F19ECFF6B680922E8288A412AC4C81C6CF51997222C8F34FFEA2D519B42128D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetLimitationDomain {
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
        $log.info( 'AssetLimitationDomain ', AP.get( this ) );
    }  

    static factory () {
        return new AssetLimitationDomain();
    }
}

export default AssetLimitationDomain;
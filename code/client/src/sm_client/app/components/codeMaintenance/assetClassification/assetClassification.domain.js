// LINT_TAG BC8D57C1B072B53F68B97E55EAB40723D52C429ECEA52CA5231B6B33AD84362
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetClassificationDomain {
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
        $log.info( 'AssetClassificationDomain ', AP.get( this ) );
    }  

    static factory () {
        return new AssetClassificationDomain();
    }
}

export default AssetClassificationDomain;
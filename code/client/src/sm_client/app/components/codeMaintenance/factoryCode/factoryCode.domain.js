// LINT_TAG E9AB5015CA2A9CF0A69CA1D1CADE873C4F3DBED7B827B896F881FE0720B3A72B
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FactoryCodeDomain {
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
        $log.info( 'FactoryCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new FactoryCodeDomain();
    }
}

export default FactoryCodeDomain;

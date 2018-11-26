// LINT_TAG AF08D6334EA71D58D200F4C118F9EBE0D5DFDBA391C06AA753DE05E90D0000A
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FederalSupplyClassificationDomain {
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
        $log.info( 'FederalSupplyClassificationDomain ', AP.get( this ) );
    }  

    static factory () {
        return new FederalSupplyClassificationDomain();
    }
}

export default FederalSupplyClassificationDomain;
// LINT_TAG D76C11FB01A605FF6AEF7BA0FBD40B5AB8BFF588B4A2637026890EAEC33F7C6D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RepairDomain {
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
        $log.info( 'RepairDomain ', AP.get( this ) );
    }  

    static factory () {
        return new RepairDomain();
    }
}

export default RepairDomain;
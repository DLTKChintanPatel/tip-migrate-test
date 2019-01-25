// LINT_TAG BEDE72FC7358235DCBEE1CE8CBA435C24A317167BB5029276313CAC5FBB4592C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProcessCodeDomain {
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
        $log.info( 'ProcessCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new ProcessCodeDomain();
    }
}

export default ProcessCodeDomain;
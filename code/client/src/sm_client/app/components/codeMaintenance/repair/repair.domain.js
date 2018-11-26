// LINT_TAG 693ADA1FC5F72734FBA295B0384A97CD33DBD126AE3CD0CD971D199863231631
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
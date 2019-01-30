// LINT_TAG 8268B0D8AADFAD47C22373BCFE9F044091B3B07BC48F4670A2CCF22B4181F766
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RepairOrderDomain {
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
        $log.info( 'RepairOrderDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RepairOrderDomain();
    }
}

export default RepairOrderDomain;
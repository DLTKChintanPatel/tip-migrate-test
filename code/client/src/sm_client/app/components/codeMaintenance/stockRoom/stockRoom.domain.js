// LINT_TAG D377FC3F946E04CF215730404E179C493A345F38CEC1728EF88DEF11BCA82AB0
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StockRoomDomain {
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
        $log.info( 'StockRoomDomain ', AP.get( this ) );
    }  

    static factory () {
        return new StockRoomDomain();
    }
}

export default StockRoomDomain;
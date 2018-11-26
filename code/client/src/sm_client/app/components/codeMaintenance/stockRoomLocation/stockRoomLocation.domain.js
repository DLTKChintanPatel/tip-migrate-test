// LINT_TAG 579F57367BD3BE81600AB2EEEC7009105ED3A0417EF7A16D21BCF41C11878AC9
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StockRoomLocationDomain {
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
        $log.info( 'StockRoomLocationDomain ', AP.get( this ) );
    }  

    static factory () {
        return new StockRoomLocationDomain();
    }
}

export default StockRoomLocationDomain;
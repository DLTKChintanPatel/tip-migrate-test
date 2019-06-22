// LINT_TAG EAEAF86F504B3EA9385EA7E0795EDFDEA2446111575706D33ABF0A866F78516E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FederalSupplyCodeDomain {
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
        $log.info( 'FederalSupplyCodeDomain ', AP.get( this ) );
    }  

    static factory () {
        return new FederalSupplyCodeDomain();
    }
}

export default FederalSupplyCodeDomain;
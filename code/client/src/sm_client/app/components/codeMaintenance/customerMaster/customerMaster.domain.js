// LINT_TAG ECB776D17EB068E6C74DD843F012B2D04524522AFBD5BDAF57343D10912A8D50
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class customerMasterDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.customerListGridData = [];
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
        $log.info( 'customerMasterDomain ', AP.get( this ) );
    }   

    static factory () {
        return new customerMasterDomain();
    }
}

export default customerMasterDomain;
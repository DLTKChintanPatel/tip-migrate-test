// LINT_TAG EAD2099E5B888E7010072452ABA666968300575CC363EB6CE3A3A026B4F3752C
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
        this.currentGridResults = [];
        this.deleteOrReactivateDataFinished = false;
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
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
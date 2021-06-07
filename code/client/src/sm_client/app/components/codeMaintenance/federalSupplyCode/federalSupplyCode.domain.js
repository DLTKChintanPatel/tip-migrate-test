// LINT_TAG BC1CA296DBBFA9B86A4EC5B7140ACE0A79FFB20CFD4AD0940E77CDAE54165960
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
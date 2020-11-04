// LINT_TAG 7AD839308D2585BF1E1412F24A8BC7793CC8A1AC187E3276869B172FCDDC5C84
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class IpSkipLotDomain {
    constructor () {
        this.clear();
        this.recordEdited = false;
        this.visibleItems = [];
        this.originalGridData = [];
        this.currentRecordIndex = {};
        this.queryData = {};
        this.active = true;
        this.newRecord = false;
        this.ipGlobalSetup = {};
    }

    createRecord() {
        this.newRecord = true;
        this.recordEdited = true;
    }

    recordIsEdited() {
        this.recordEdited = true;
    }

    saveCancel() {
        this.newRecord = false;
        this.recordEdited = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'ipSkipLotDomain ', AP.get( this ) );
    }

    static factory () {
        return new IpSkipLotDomain();
    }
}

export default IpSkipLotDomain;

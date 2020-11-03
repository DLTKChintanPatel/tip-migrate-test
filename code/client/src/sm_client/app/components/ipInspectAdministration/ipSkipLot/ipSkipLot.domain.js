// LINT_TAG 31D2996EEA63D9770DE7FE0D6759A65BC1A611B4889CF45F8BBD925930816E0B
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

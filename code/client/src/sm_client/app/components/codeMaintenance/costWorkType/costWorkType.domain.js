// LINT_TAG B9120CFDF263E0B940FC6334C01902F0C721B27B797D6A78A79DF27ED07F8E07
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CostWorkTypeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly =false;
        this.queryData = {
            active: true
        };
        this.mapSource = {};
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.originalGridData.slice(),
            paginate: false
        });
    }

    dumpToLog () {
        $log.info( 'costWorkTypeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CostWorkTypeDomain();
    }
}

export default CostWorkTypeDomain;
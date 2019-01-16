// LINT_TAG FC86676F23B95BCAB7EE2214D39630D7E9213A83C6BC33CDB46AE9D54A0948CB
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
// LINT_TAG 6CC9889C2F7EAC5E192766147E746AD52DF409BA446A07789EE6CF73DBB2851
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
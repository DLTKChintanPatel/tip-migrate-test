// LINT_TAG 34943D54AAA7D3794E0D4EE371CE6F4688966F8060FD8F895AA582205BCBB43
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CustomerTypeDomain {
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
        $log.info( 'customerTypeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CustomerTypeDomain();
    }
}

export default CustomerTypeDomain;
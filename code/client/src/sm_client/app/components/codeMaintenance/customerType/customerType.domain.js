// LINT_TAG 18F35AB8E7F9B6E750765226DC51BB7A49562E2C5D5BEF77132DEADBDC9EEE1F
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
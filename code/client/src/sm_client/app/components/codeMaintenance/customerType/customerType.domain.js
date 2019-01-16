// LINT_TAG CF044979478BF082E95D6685EC808CF0A491BCF361BA64E3CBC3B7DDFF94BA81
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
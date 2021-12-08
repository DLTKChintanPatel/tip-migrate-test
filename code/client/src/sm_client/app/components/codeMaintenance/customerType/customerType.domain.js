// LINT_TAG D9171EBF7C8716B671C4067CBF5CFDFD5101E408B78E287FBEB776239503A273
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
        this.isScreenReadOnly = false;
        this.queryData = {
            "active":        true,
            "usingChildren": false
        };
        this.mapSource = {};
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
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
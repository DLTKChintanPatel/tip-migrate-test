// LINT_TAG F199D839882B64E647335611D1BD0EAC0F69FA2D64F7B72A8BD484744F8A7AAE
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
        $log.info( 'costWorkTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new CostWorkTypeDomain();
    }
}

export default CostWorkTypeDomain;
// LINT_TAG 5EB07A92BF5727F76AE0B4B61E2FBDAC6860CAA1A62FF26637C0F780FE544A58
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FindingCodeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly = false;
        this.queryData = {
            "active":       true,
            "includeChild": false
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
        $log.info( 'findingCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new FindingCodeDomain();
    }
}

export default FindingCodeDomain;
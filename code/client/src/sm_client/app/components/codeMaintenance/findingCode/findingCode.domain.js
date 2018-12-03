// LINT_TAG 2ADD8CEB216CC6FA8E5FD16A9A279A4BE15BA45AD70C5E013C63224C84E2690C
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
        $log.info( 'findingCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new FindingCodeDomain();
    }
}

export default FindingCodeDomain;
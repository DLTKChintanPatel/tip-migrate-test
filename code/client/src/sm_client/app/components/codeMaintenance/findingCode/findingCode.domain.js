// LINT_TAG A9C784EED86F011008619425AE0F1391506B379ECDD34D44D628F0F966C9ED02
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
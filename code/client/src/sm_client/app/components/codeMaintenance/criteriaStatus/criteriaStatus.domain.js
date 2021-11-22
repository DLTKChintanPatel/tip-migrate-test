// LINT_TAG BF1D951C2A0474504D6D53BE6D2EEE38A02CF1A91BC51DD0131BF6B0084B47AB
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CriteriaStatusDomain {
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
        $log.info( 'criteriaStatusDomain ', AP.get( this ) );
    }

    static factory () {
        return new CriteriaStatusDomain();
    }
}

export default CriteriaStatusDomain;
// LINT_TAG ACB20ECAD048A14D009AF7F21BDBF6801BF1F22BA7052DD25F7FF626894B9BC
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
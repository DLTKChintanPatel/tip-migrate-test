// LINT_TAG 2481BAD60F3077D06B6FE0FD9FD2CEDB89B8B548BF50D970EA4B421C1E4BD5A6
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CriteriaClassificationDomain {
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
        $log.info( 'criteriaClassificationDomain ', AP.get( this ) );
    }

    static factory () {
        return new CriteriaClassificationDomain();
    }
}

export default CriteriaClassificationDomain;
// LINT_TAG 8EB3212CA81B8C26E5622C401F1D7166376EE1366E71148C936234FDAADE6FA
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiCriteriaStatusDomain {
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
            includeChild: false,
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
        $log.info( 'riCriteriaStatusDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiCriteriaStatusDomain();
    }
}

export default RiCriteriaStatusDomain;
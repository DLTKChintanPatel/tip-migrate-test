// LINT_TAG 93E483B10A34B6729E524F2D445BC02A899CCFE8385D3A4819DB349CCC10F133
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiCriteriaClassificationDomain {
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
        $log.info( 'riCriteriaClassificationDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiCriteriaClassificationDomain();
    }
}

export default RiCriteriaClassificationDomain;
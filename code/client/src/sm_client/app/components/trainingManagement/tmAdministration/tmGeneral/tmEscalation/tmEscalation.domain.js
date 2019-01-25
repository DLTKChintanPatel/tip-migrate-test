// LINT_TAG FF0DEA313BA53B2D7672DD2865CF29C6AACC10F31256A3DE44850460E9F3C800
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmEscalationDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.recordEdited = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly =false;
        this.queryData = {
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
        $log.info( 'tmEscalationDomain ', AP.get( this ) );
    }   

    static factory () {
        return new TmEscalationDomain();
    }
}

export default TmEscalationDomain;
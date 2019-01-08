// LINT_TAG 2522F8FA0FF9485675BED1F65068DFBD58005C871850A7157C7312187C8199DD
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
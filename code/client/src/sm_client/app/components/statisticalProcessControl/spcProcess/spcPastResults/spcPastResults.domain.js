// LINT_TAG CAD19D3530EC30A6284AB8CD0379C33B1F9200E3727AA49E002EE217EC7DA851
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SpcPastResultsCodeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.gridData = [];
        this.gridDataResults = [];
        this.firstLoad = true;
        this.mapSource = {};
        this.readOnly = false;
        this.queryData = {
            active: true
        }
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.gridData.slice(),
            paginate: false
        });
    }

    dumpToLog () {
        $log.info( 'spcPastResultsCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new SpcPastResultsCodeDomain();
    }
}

export default SpcPastResultsCodeDomain;
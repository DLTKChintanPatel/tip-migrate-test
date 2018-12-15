// LINT_TAG 7CDF9BC00BCA4A17B342FA34D7BCB9DBD286098CA06FC021CCFC907B9C657425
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
        this.query = {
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
// LINT_TAG 3B77310B9D81EE10B58394C966C2CBF4E75A035A20F9FCC710282565C8429E6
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
        this.originalData = [];
        this.gridDataResults = [];
        this.points = [];
        this.firstLoad = true;
        this.mapSource = {};
        this.readOnly = false;
        this.standalone = true;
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
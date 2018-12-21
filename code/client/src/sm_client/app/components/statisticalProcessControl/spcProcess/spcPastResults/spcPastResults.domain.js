// LINT_TAG 23DAD9802048C6D836EF66379E467C786A0821D64C837898DD363FCACF3BED1C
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
        this.standalone = false;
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
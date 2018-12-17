// LINT_TAG 340635629C7246CF3974C19075CF7469B4A73D71CBC29861B4855F852C4EE446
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
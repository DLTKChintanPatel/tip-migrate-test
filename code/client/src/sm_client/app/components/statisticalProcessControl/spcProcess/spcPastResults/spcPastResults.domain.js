// LINT_TAG D07FA564657CD3EDD72EF2D676C42ED09D56BD2F7D334030D6362F6AE0EE4583
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SpcPastResultsDomain {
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
        this.caPwadmin = {};
        this.query = {
            active: true
        }
    }
    
    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.gridData ? this.gridData.slice() : [],
            paginate: false
        });
    }

    dumpToLog () {
        $log.info( 'spcPastResultsDomain ', AP.get( this ) );
    }   

    static factory () {
        return new SpcPastResultsDomain();
    }
}

export default SpcPastResultsDomain;
// LINT_TAG C896E61256600FA793F780F7B5BDEA9D438E8A131D784EAFF08DD8D97B62AF24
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
        this.sessionAvailable = false;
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
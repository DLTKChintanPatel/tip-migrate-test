// LINT_TAG 371D785C5651C9686917026F36299E7DEADAC8BA904FBAAA684DDC5C81F66077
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
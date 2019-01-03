// LINT_TAG C1950D70D9D7479E805C5C09EE9FBB9523A07FDBDABA49387812B274C9F489C0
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
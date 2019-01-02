// LINT_TAG 985BE7F7ACC65EEC40E19E708DC4E580AA131E10B7B1C7E17395D23466F43BC1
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
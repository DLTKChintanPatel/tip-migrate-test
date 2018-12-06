// LINT_TAG 708E143AB3C0B18E102FA008D92DCC8198B34951129475584CD359F38A6506CE
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SpcParametersCodeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.creatingNewRecord = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.gridData = [];
        this.gridDataResults = [];
        this.firstLoad = true;
        this.mapSource = {};
        this.readOnly = false;
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.gridData.slice(),
            paginate: false
        });
    }

    dumpToLog () {
        $log.info( 'spcParametersCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new SpcParametersCodeDomain();
    }
}

export default SpcParametersCodeDomain;
// LINT_TAG 66E651F250C996327DE1B0C0010C37E536D29F01BAA20411244D233E66F08DE6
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
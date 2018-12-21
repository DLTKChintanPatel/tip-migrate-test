// LINT_TAG 3600DD7721207C7FCD380EF80022EEA4760C8D05EB701565B3FD073AB74CA0E6
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PartCriticalityCodeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly =false;
        this.query = {
            active: true
        };
        this.mapSource = {};
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.originalGridData.slice(),
            paginate: false
        });
    }

    dumpToLog () {
        $log.info( 'partCriticalityCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new PartCriticalityCodeDomain();
    }
}

export default PartCriticalityCodeDomain;
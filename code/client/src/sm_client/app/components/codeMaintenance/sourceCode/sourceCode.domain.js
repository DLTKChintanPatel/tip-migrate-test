// LINT_TAG 97D6DB3C4E7CD77EA4F52D18CB9E9B686F6550EA3F3E9C2189569639DC3CC644
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SourceCodeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly =false;
        this.queryData = {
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
        $log.info( 'sourceCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new SourceCodeDomain();
    }
}

export default SourceCodeDomain;
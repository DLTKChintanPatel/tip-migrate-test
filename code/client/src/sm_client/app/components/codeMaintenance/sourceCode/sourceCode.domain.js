// LINT_TAG F2A92A5B4759E5319E8EBA8BC1EAD9DF66FB912C7ECD96F4221A85FA35CB4887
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
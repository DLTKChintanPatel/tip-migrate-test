// LINT_TAG 46D0599064896646AE23BE425DAC777965B634A4B8E896A31312A17A4EE71F66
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
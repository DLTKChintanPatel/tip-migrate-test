// LINT_TAG 594E01533059557DCAA1A154559D630781A7B474E997A28CCD0729F796732A49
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
        this.isScreenReadOnly = false;
        this.queryData = {
            "active":        true,
            "usingChildren": false
        };
        this.mapSource = {};
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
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
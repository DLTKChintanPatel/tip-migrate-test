// LINT_TAG 207D700EACDEE4D94EA28532132DB71B84E0B369716376F4BD169D063BE73E58
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class MDTaskCodeDomain {
    constructor () {
        this.clear();
    }

    clear() {
        AP.set( this, {} );
        this.fromModule = null;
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
        this.allAttachmentBarSettings = [];
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    dumpToLog () {
        $log.info( 'MDTaskCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new MDTaskCodeDomain();
    }
}

export default MDTaskCodeDomain;
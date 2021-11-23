// LINT_TAG 297FB0F87112E8E71C040B75013FA09AED0DA9C1A5F659185793D0AB9EA3D37B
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
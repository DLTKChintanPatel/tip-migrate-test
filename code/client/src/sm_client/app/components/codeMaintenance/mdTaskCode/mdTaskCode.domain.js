// LINT_TAG 3664881D3ABEC962CC9C006B1E5DB3D1D4EEEDABE589E0768903F9AF7F95B67B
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
            "active": true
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
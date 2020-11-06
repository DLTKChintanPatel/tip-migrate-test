// LINT_TAG D70D261B3693B70ECDE62D4C60FA2B8A7D95DEB0B4783837243590E41093DEEC
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class IpSkipLotDomain {
    constructor () {
        this.clear();
        this.recordEdited = false;
        this.gridVisibleItems = [];
        this.originalGridData = [];
        this.currentRecordIndex = {};
        this.queryData = {};
        this.active = true;
        this.newRecord = false;
        this.ipGlobalSetup = {};
        this.firstLoad = true;
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    createRecord() {
        this.newRecord = true;
        this.recordEdited = true;
    }

    recordIsEdited() {
        this.recordEdited = true;
    }

    saveCancel() {
        this.newRecord = false;
        this.recordEdited = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'ipSkipLotDomain ', AP.get( this ) );
    }

    static factory () {
        return new IpSkipLotDomain();
    }
}

export default IpSkipLotDomain;

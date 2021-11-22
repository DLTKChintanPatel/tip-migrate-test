// LINT_TAG DDA91797C2402425B5A18B1320BD248FA172258435C3CF21CCE171608AB1BA06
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
        this.isScreenReadOnly = false;
        this.query = {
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
        $log.info( 'partCriticalityCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new PartCriticalityCodeDomain();
    }
}

export default PartCriticalityCodeDomain;
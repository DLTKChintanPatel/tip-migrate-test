// LINT_TAG CC4CCFB224BD4D47D54A7149D7F951499923B4999BA8F4ADBA8C9023048F3C88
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
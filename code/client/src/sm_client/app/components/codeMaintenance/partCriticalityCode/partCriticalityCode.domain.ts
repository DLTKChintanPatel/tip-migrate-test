// LINT_TAG CC4CCFB224BD4D47D54A7149D7F951499923B4999BA8F4ADBA8C9023048F3C88
'use strict';
import DataSource from 'devextreme/data/data_source';
import $log from '../../../../scripts/hiram-logger.js';

const AP = new WeakMap();
class PartCriticalityCodeDomain {
    recordEdited: boolean;
    newRecord: boolean;
    currentSelectedRecord: any;
    originalGridData: any;
    originalGridDataResults: any;
    isScreenReadOnly: boolean;
    query: {active: boolean, usingChildren: boolean };
    mapSource: DataSource;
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
        this.mapSource = undefined;
    }

    createMapSource() {
        this.mapSource = new DataSource({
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
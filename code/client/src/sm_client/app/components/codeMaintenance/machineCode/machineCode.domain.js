// LINT_TAG 482C191CBBF23F838CDE152CDD2DDEC07824EB69D266B278779A6D67E8ACE8EB
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class MachineCodeDomain {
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
        this.queryData = {
            "allowQueryLbu": false,
            "active":        true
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
        $log.info( 'machineCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new MachineCodeDomain();
    }
}

export default MachineCodeDomain;
// LINT_TAG B14D72AD46EF9D30F45DE4C91DA3F67098A60513ECBA9AB2903276A8808C071C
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
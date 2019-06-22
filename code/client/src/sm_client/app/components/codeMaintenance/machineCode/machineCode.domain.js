// LINT_TAG C704DE067E063E04C4540154D040B242B01A774654489F5CD2F88E3E8C975784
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
        this.isScreenReadOnly =false;
        this.queryData = {
            allowQueryLbu: false,
            active: true
        };
        this.mapSource = {};
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.originalGridData.slice(),
            paginate: false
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
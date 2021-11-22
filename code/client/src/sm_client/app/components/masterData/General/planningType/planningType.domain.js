// LINT_TAG FFE5E7CADDBD6A0E45EB94FDF89B4B230BEAEF5A8683571F561BBA59375E7952
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PlanningTypeDomain {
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
        $log.info( 'planningTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new PlanningTypeDomain();
    }
}

export default PlanningTypeDomain;
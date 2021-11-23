// LINT_TAG A498CA87CCF21A9CA180CA65CCFA428B84EEEE99B6A66CF1E234F79CEBAAA19F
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
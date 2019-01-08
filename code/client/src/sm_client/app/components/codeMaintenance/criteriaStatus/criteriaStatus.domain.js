// LINT_TAG 93BB46DC2219E9CD18910D31C7CC42680CEA94377A7F41E8B582642E2E1B086F
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CriteriaStatusDomain {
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
        $log.info( 'criteriaStatusDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CriteriaStatusDomain();
    }
}

export default CriteriaStatusDomain;
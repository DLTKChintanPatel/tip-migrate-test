'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CriteriaClassificationDomain {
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
        $log.info( 'criteriaClassificationDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CriteriaClassificationDomain();
    }
}

export default CriteriaClassificationDomain;
// LINT_TAG 8C974BBF8BAE46F8CA047C6D1CBE5AC97A8E6678A0E5A1408DA19726468BFFD9
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiCriteriaClassificationDomain {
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
            includeChild: false,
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
        $log.info( 'riCriteriaClassificationDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiCriteriaClassificationDomain();
    }
}

export default RiCriteriaClassificationDomain;
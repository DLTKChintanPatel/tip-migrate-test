// LINT_TAG D2547ED5167D0B87D8B8533061B86E0652451A38267ED1351BD051CE94F4B0AC
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StandardTextDomain {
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
        $log.info( 'standardTextDomain ', AP.get( this ) );
    }   

    static factory () {
        return new StandardTextDomain();
    }
}

export default StandardTextDomain;
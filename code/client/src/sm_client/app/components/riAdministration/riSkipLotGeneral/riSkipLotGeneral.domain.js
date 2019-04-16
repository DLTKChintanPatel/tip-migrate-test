// LINT_TAG 65A04C816070B6E3E3D7C3FFC0B0E0C357ECE916B9E7DF39E335C40FFEB6561F
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiSkipLotGeneralDomain {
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
        this.query = {
            active: true
        };
        this.mapSource = {};
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.originalGridData ? this.originalGridData.slice() : [],
            paginate: false
        });
    }

    dumpToLog () {
        $log.info( 'riSkipLotGeneralDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiSkipLotGeneralDomain();
    }
}

export default RiSkipLotGeneralDomain;

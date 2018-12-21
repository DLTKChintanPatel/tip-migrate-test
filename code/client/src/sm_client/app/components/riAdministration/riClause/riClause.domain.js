// LINT_TAG 2DEA0D9B1057E5A0F4446AEEE765CA66D901F2BEAE8394678C90F88CB9509189
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiClauseDomain {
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
            store: this.originalGridData.slice(),
            paginate: false
        });
    }

    dumpToLog () {
        $log.info( 'riClauseDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiClauseDomain();
    }
}

export default RiClauseDomain;
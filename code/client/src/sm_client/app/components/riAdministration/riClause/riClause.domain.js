// LINT_TAG 9A26B4E98D7678CA32319BC8382EA804A2DFECE699CA9FE48EADF814F1F45C98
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
        $log.info( 'riClauseDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiClauseDomain();
    }
}

export default RiClauseDomain;
// LINT_TAG 85AF7865028C7DFCBD31FC829AE280BF8678FE65CC94A8BEA827D07B3B0C5AD0
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ChEscalationDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.recordEdited = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly =false;
        this.loadChType = true;
        this.chTypeList = [];
        this.queryData = {
            allOpenStatusSelected: false,
            selectedStatus: []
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
        $log.info( 'chEscalationDomain ', AP.get( this ) );
    }   

    static factory () {
        return new ChEscalationDomain();
    }
}

export default ChEscalationDomain;
// LINT_TAG F7711AE495F0A5EF9C123B95FA97C4F045C1CE624E2CED8F46579DAB206C6CE1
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
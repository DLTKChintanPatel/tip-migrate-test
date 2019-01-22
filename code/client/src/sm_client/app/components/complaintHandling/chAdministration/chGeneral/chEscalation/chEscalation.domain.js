// LINT_TAG 96F0E436D7D8521B646C22C53BDF6B805910F61E208CC09B9ADB891BC90233D7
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
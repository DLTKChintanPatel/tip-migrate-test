// LINT_TAG 7366244F2A4F22D994B378F07D94B72F0AEDF0422958F837F63755345B7A245
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmEscalationDomain {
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
        this.queryData = {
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
        $log.info( 'tmEscalationDomain ', AP.get( this ) );
    }   

    static factory () {
        return new TmEscalationDomain();
    }
}

export default TmEscalationDomain;
// LINT_TAG DB090A4A49DFCD6F841E5BDF0F6A28D7555C6315A952B6F5C97C339D6F6B5285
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
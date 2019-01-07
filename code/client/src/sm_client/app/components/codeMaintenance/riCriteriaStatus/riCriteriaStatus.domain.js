// LINT_TAG CE2594B7CC73CB296C1E3F59C85452EFB48FA998CAC31625241978B0FC20947A
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiCriteriaStatusDomain {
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
        $log.info( 'riCriteriaStatusDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiCriteriaStatusDomain();
    }
}

export default RiCriteriaStatusDomain;
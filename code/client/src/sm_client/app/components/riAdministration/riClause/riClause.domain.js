// LINT_TAG C127D569CA1AA58EF080840C049B9E521862E956DB8199541323C1F191F399A1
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
        this.isScreenReadOnly = false;
        this.allAttachmentBarSettings = [];
        this.query = {
            "active": true
        };
        this.mapSource = {};
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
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
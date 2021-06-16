// LINT_TAG 1EE40A3A960F3713E7B419674249070311A47C11C47DB60E987733F0161E0A01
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
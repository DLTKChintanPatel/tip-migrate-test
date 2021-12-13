// LINT_TAG 40507960CB663984E78E71847B5A912E06005FF60B0FFBBAFA9AA1A9A5932788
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
        this.usingChildren = false;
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
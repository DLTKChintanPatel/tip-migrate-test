// LINT_TAG 77873026DA3B489838989A5B57F155CF61712DBBD99B694FEFAAF71855FAD850
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StandardTextDomain {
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
        this.queryData = {
            "active":        true,
            "usingChildren": false
        };
        this.mapSource = {};
        this.allAttachmentBarSettings = [];
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    dumpToLog () {
        $log.info( 'standardTextDomain ', AP.get( this ) );
    }

    static factory () {
        return new StandardTextDomain();
    }
}

export default StandardTextDomain;
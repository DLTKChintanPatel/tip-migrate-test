// LINT_TAG CD68107A522B7621CD17940E3B01F0139B87AC58150961A8F3DDC8FB407036CC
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
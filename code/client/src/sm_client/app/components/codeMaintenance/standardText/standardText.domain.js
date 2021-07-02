// LINT_TAG FFE7502BE8090568CE74ABBE5D2FAAF4E7B2EEDB66CF9E16D4F4855D978E127C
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
            "active": true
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
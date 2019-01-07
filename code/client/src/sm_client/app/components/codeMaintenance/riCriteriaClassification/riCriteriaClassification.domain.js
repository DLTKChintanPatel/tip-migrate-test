// LINT_TAG D7E4443A2CAC12BDD906D125CDFEE330A8BE98ADDD2939C33A3BD1DF60407644
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiCriteriaClassificationDomain {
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
        $log.info( 'riCriteriaClassificationDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiCriteriaClassificationDomain();
    }
}

export default RiCriteriaClassificationDomain;
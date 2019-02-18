// LINT_TAG A13E7615278BF2EAEF370F4CF7E06EE86CF77D972A16BD5F073BFEF5CFB6FFA6
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DMTaskCodeDomain {
    constructor () {
        this.clear();
    }

    clear(){
        AP.set( this, {} );
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly =false;
        this.queryData = {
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
        $log.info( 'DMTaskCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DMTaskCodeDomain();
    }
}

export default DMTaskCodeDomain;
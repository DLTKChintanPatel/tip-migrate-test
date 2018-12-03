// LINT_TAG C3C1E36C7E6B9F2F637EA544AECA385BB0B643ACCF19BC47AABCD34464BBB1D
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FindingCodeDomain {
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
        $log.info( 'findingCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new FindingCodeDomain();
    }
}

export default FindingCodeDomain;
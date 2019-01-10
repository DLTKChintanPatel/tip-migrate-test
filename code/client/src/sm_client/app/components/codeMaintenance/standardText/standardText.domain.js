// LINT_TAG BD43168A0F881E9D38D7F10D3B70E4EDBDB861F618982459E5687DFB4BE5A413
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
        $log.info( 'standardTextDomain ', AP.get( this ) );
    }   

    static factory () {
        return new StandardTextDomain();
    }
}

export default StandardTextDomain;
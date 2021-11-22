// LINT_TAG 2FDBD549CBCAA9128D993FD7A2FE285A447B97A04E760F52107052CC1C5D03C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ActionDomain {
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
        this.query = {
            "active":        true,
            "usingChildren": false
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
        $log.info( 'actionDomain ', AP.get( this ) );
    }

    static factory () {
        return new ActionDomain();
    }
}

export default ActionDomain;

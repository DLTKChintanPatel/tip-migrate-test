// LINT_TAG D793B73E509E9B815B38E3FDB36222CA976472A8B85940B3F79FE3EFCC09B8DE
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

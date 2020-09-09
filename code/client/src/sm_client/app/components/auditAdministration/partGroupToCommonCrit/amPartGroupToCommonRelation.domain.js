// LINT_TAG 64619C4C6C4FBA9A0C75B911DC88EACDED211ABBA10D4FF79F6B5AEE733E0820
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PartGroupToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'amPartGroupToCommonRelationDomain', AP.get( this ) );
    }

    setPartGroupList(data) {
        this.partGroupList = data;
    }

    getPartGroupList() {
        return this.partGroupList;
    }

    getCurrentPartGroupData() {
        return this.currentPartGroupData;
    }

    setCurrentPartGroupData(data) {
        if (data) {
            this.currentRecordIndex = this.partGroupList.findIndex(audit => audit.partGroup === data.partGroup);
        }
        this.currentPartGroupData = data;
    }

    clearPartGroupToCommCritDomain() {
        this.partGroupList = [];
        this.currentPartGroupData = {};
        this.currentPartGroupRecordIndex = 0;
        this.amPartGroupListGridData = [];
        this.partGroupGridState = {};
    }

    static factory () {
        return new PartGroupToCommonRelationDomain();
    }
}

export default PartGroupToCommonRelationDomain;
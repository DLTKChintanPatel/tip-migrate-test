// LINT_TAG C27D4BA17CFB652AACE733A46A8E632FB4AD19DDD0690D7A669B8EABA17C3F48
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class PartGroupToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.usingChildren = false;
        this.partGroupList = [];
        this.currentPartGroupData = {};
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
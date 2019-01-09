// LINT_TAG A1501EE69BE4DAA28DA4610EFED1EE6FC315602A8E41D36B069BB233DE190BE4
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
        $log.info( 'riPartGroupToCommonRelationDomain', AP.get( this ) );
    }

    setPartGroupList(data){
        this.partGroupList = data;
    }

    getPartGroupList(){
        return this.partGroupList
    }

    getCurrentPartGroupData(){
        return this.currentPartGroupData 
    }

    setCurrentPartGroupData(data){
        this.currentRecordIndex = this.partGroupListForUI.findIndex(audit => audit.partGroup === data.partGroup);
        this.currentPartGroupData = data
    }

    getPartGroupListForUI(){
        return this.partGroupListForUI
    }

    setPartGroupListForUI(data){
        this.partGroupListForUI = data
    }

    clearPartGroupToCommCritDomain(){
        this.partGroupList = []
        this.currentPartGroupData ={};
        this.currentPartGroupRecordIndex = 0
        this.partGroupListForUI =[]
        this.partGroupGridState = {}
    }

    static factory () {
        return new PartGroupToCommonRelationDomain();
    }
}

export default PartGroupToCommonRelationDomain;
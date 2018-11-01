// LINT_TAG B7076D52A3B5591BEC7F42F0B1FC3616AEEFF7F95C101B7C2EC68E7801B37F03
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ReceivingInspectionDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        // List Tab
        this.receivingInspectionListData = [];
        this.currentReceivingInspectionGridResults = [];
        this.currentRIIndex = 0;
        this.firstRILoad = false;
        this.currentSelectedRI = {};

        // Identification tab
        this.RIIdentDeliveryDateDetailListData = [];
        
        // Criteria Tab
        this.RICriteriaListData = [];
        this.currentSelectedRICriteria = {};
        this.currentRICriteriaGridResults = [];
        this.firstRICriteriaLoad = false;
        this.currentRICriteriaIndex = 0;

        // Query Check boxes
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();
    }

    clearQueryCheckBoxData(){
        this.queryCheckBoxData.waitingInspection = true;
        this.queryCheckBoxData.startedInspection = false;
        this.queryCheckBoxData.completedInspection = false;
        this.queryCheckBoxData.waitingSourceInspection = false;
        this.queryCheckBoxData.startedSourceInspection = false;
        this.queryCheckBoxData.completedSourceInspection = false;
        this.queryCheckBoxData.skippable = undefined;
    }

    dumpToLog () {
        $log.info( 'receivingInspectionDomain ', AP.get( this ) );
    }   

    static factory () {
        return new ReceivingInspectionDomain();
    }
}

export default ReceivingInspectionDomain;
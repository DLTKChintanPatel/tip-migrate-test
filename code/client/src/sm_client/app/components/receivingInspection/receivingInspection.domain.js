// LINT_TAG 709C996F881979AE50BE3DE92021E778B934F1D11994CC05D04797314A14F6C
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

        // non-traceable Result
        this.RINonTraceableResultData = [];
        this.currentRINonTraceableResultRecord = {};
        this.currentRINonTraceableResultResults = [];
        this.firstRINonTraceableResultLoad = false;
        this.currentRINonTraceableResultIndex = 0;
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
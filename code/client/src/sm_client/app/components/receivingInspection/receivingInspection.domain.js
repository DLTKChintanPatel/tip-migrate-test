// LINT_TAG 47138A8C4750C750D3A0E3DBB63151EAD98811BF2743FA789391D53B60B7B6F8
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ReceivingInspectionDomain {
    constructor() {
        // Global
        this.isScreenReadOnly = true;
        this.riSetup = {};
        this.clear();
    }

    clear() {
        AP.set(this, {});
        // List Tab
        this.receivingInspectionListData = [];
        this.currentReceivingInspectionGridResults = [];
        this.currentRIIndex = 0;
        this.firstRILoad = false;
        this.currentSelectedRI = {};

        // Identification tab
        this.RIIdentDeliveryDateDetailListData = [];
        this.riIdentRec = {};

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

        // Traceable Result
        this.RITraceableResultData = [];
        this.currentRITraceableResultRecord = {};
        this.currentRITraceableResultResults = [];
        this.firstRITraceableResultLoad = false;
        this.currentRITraceableResultIndex = 0;
    }

    clearQueryCheckBoxData() {
        this.queryCheckBoxData.waitingInspection = true;
        this.queryCheckBoxData.startedInspection = false;
        this.queryCheckBoxData.completedInspection = false;
        this.queryCheckBoxData.waitingSourceInspection = false;
        this.queryCheckBoxData.startedSourceInspection = false;
        this.queryCheckBoxData.completedSourceInspection = false;
        this.queryCheckBoxData.skippable = undefined;
    }

    setRiSetup(riSetup) {
        this.riSetup = riSetup;
    }

    setRiPwAdmin(riPwAdmin) {
        this.riPwAdmin = riPwAdmin;
        this.allowViewEditInspections = riPwAdmin.allowViewEditInspections == 'T' ? true : false;
    }
    setPsPwAdmin(psPwAdmin) {
        this.psPwAdmin = psPwAdmin;
    }

    dumpToLog() {
        $log.info('receivingInspectionDomain ', AP.get(this));
    }

    static factory() {
        return new ReceivingInspectionDomain();
    }
}

export default ReceivingInspectionDomain;

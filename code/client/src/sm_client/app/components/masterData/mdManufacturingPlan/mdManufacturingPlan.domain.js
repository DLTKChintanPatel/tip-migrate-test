// LINT_TAG DD7D9A88E8C0564A3EB15AB4D4929A140F951E593A7BE634271252DC959D08CA
'use strict';
const AP = new WeakMap();
import Enums from "../../common/enums";
class MdManufacturingPlanDomain {
    constructor() {
        this.enums = new Enums();
        this.clear();
    }

    clear() {
        AP.set(this, {});
        this.recordEdited = false;
        this.isScreenReadOnly = false;
        this.newRecord = false;
        this.latest = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.currentSelectedRecordOriginalData = {};
        this.lastQuery = {};
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.manufacturingPlanListGridData = [];
        this.manufacturingPlanListGridDataResult = [];
        this.sfeSetup = {};
        this.defaultPlanningType = null;
        this.planningTypeList = [];
        this.planCommentsTextEdited = false;
        this.changeCommentsTextEdited = false;
        this.planningApprovalTypeList = [];
        this.hideReactiveBtn = true;

        this.planApprovalGridData = [];
        this.routingData = {};
        this.routeCodeDataLoaded = false;

        this.summeryChanges = [];
        this.selectedRouteStepForNavigationPurpose = null;
        this.allAttachmentBarSettings = [];
        this.includeAttachments = false;
        this.includeGraphicImage = false;
        if (typeof (window.Storage) !== "undefined") {
            this.includeAttachments = window.localStorage.getItem(this.enums.LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_ATTACHMENTS) && window.localStorage.getItem(this.enums.LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_ATTACHMENTS) == "true" ? true : false;
            this.includeGraphicImage = window.localStorage.getItem(this.enums.LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_HEADER_IMAGE) && window.localStorage.getItem(this.enums.LOCAL_STORAGE_KEYS.MFG_PLAN_REPORT_INCLUDE_HEADER_IMAGE) == "true" ? true : false;
        }
        this.alwEditRouteInspStepOnly = false;
        this.allowedOpMethods = [ "I", "S" ];
    }

    ifMfgPlanLatest() {
        let isLatest = false;
        if (this.currentSelectedRecord) {
            isLatest = this.currentSelectedRecord.planRevision == this.currentSelectedRecord.latestPlanRevision;
        }
        return isLatest;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.planCommentsTextEdited = false;
        this.changeCommentsTextEdited = false;
    }

    static factory() {
        return new MdManufacturingPlanDomain();
    }
}

export default MdManufacturingPlanDomain;

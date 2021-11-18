// LINT_TAG 89E50B9C12490D0A6F417F984F7C9FA3C399155855A1A356207CCA5A5A4B22DB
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
        this.sfHeaderTextEdited = false;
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
        this.sfHeaderTextEdited = false;
    }

    static factory() {
        return new MdManufacturingPlanDomain();
    }
}

export default MdManufacturingPlanDomain;

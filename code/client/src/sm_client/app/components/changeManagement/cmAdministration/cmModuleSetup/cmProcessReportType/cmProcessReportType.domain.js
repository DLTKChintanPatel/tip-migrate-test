// LINT_TAG AD42A48FB8E444689C5E3D4117BF8E0BFA30F16526DBDA257A24F8A7DECD2DA8
'use strict';
import $log from 'hlog';
import { forEach } from 'lodash';

const AP = new WeakMap();
class CmProcessReportTypeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentSelectedRecordOriginalData = {};
        this.cmProcessReportTypeGridData = [];
        this.cmProcessReportTypeGridResults = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.booleanFields = [ "showProcessing", "showApprovals", "showFollowup", "showClosure", "showActionHist", "showAttention",
            "showReportTitle", "showIntroMtsn", "showCloseMtsn", "showAuthor", "showAuthTitle", "showBlankApproval",
            "showBlankClosure", "addPageHeader", "addPageFooter" ];
    }

    convertDataForUi(item) {
        this.booleanFields.forEach(field => {
            item[field + "Value"] = item[field] == 'T' ? true : false;
        });
    }

    convertDataForServer(item) {
        this.booleanFields.forEach(field => {
            item[field] = item[field + "Value"] == true ? 'T' : 'F';
        });
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    dumpToLog () {
        $log.info( 'cmProcessReportTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new CmProcessReportTypeDomain();
    }
}

export default CmProcessReportTypeDomain;
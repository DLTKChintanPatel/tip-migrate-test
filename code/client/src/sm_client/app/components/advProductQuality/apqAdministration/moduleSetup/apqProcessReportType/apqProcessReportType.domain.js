// LINT_TAG C9DCD2138B1D857F4E6B0A04AE0D5B4084BF81367AD686ACD73D82623CF00518
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ApqProcessReportTypeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentSelectedRecordOriginalData = {};
        this.apqProcessReportTypeGridData = [];
        this.apqProcessReportTypeGridResults = [];
    }

    updateApqProcessReportTypeGridData() {
        if(!this.newRecord) {
            if(this.apqProcessReportTypeGridData && this.apqProcessReportTypeGridData.length > 0) {
                let rowIndex = this.apqProcessReportTypeGridData.findIndex(item => item.caRptType == this.currentSelectedRecordOriginalData.caRptType);
                if(rowIndex != -1) {
                    this.apqProcessReportTypeGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
            if(this.apqProcessReportTypeGridResults && this.apqProcessReportTypeGridResults.length > 0) {
                let rowIndex = this.apqProcessReportTypeGridResults.findIndex(item => item.caRptType == this.currentSelectedRecordOriginalData.caRptType);
                if(rowIndex != -1) {
                    this.apqProcessReportTypeGridResults[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.apqProcessReportTypeGridData.push(this.currentSelectedRecordOriginalData);
            this.apqProcessReportTypeGridResults.push(this.currentSelectedRecordOriginalData);
        }
    }

    convertDataForUi(item) {
        item.showProcessingValue = item.showProcessing == 'T' ? true : false;
        item.showApprovalsValue = item.showApprovals == 'T' ? true : false;
        item.showFollowupValue = item.showFollowup == 'T' ? true : false;
        item.showClosureValue = item.showClosure == 'T' ? true : false;
        item.showActionHistValue = item.showActionHist == 'T' ? true : false;
        item.showAttentionValue = item.showAttention == 'T' ? true : false;
        item.showReportTitleValue = item.showReportTitle == 'T' ? true : false;
        item.showIntroMtsnValue = item.showIntroMtsn == 'T' ? true : false;
        item.showCloseMtsnValue = item.showCloseMtsn == 'T' ? true : false;
        item.showAuthorValue = item.showAuthor == 'T' ? true : false;
        item.showAuthTitleValue = item.showAuthTitle == 'T' ? true : false;
        item.showBlankApprovalValue = item.showBlankApproval == 'T' ? true : false;
        item.showBlankClosureValue = item.showBlankClosure == 'T' ? true : false;
        item.addPageHeaderValue = item.addPageHeader == 'T' ? true : false;
        item.addPageFooterValue = item.addPageFooter == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.showProcessing = item.showProcessingValue == true ? 'T' : 'F';
        item.showApprovals = item.showApprovalsValue == true ? 'T' : 'F';
        item.showClosure = item.showClosureValue == true ? 'T' : 'F';
        item.showActionHist = item.showActionHistValue == true ? 'T' : 'F';
        item.showAttention = item.showAttentionValue == true ? 'T' : 'F';
        item.showReportTitle = item.showReportTitleValue == true ? 'T' : 'F';
        item.showIntroMtsn = item.showIntroMtsnValue == true ? 'T' : 'F';
        item.showCloseMtsn = item.showCloseMtsnValue == true ? 'T' : 'F';
        item.showAuthor = item.showAuthorValue == true ? 'T' : 'F';
        item.showAuthTitle = item.showAuthTitleValue == true ? 'T' : 'F';
        item.showBlankApproval = item.showBlankApprovalValue == true ? 'T' : 'F';
        item.showBlankClosure = item.showBlankClosureValue == true ? 'T' : 'F';
        item.addPageHeader = item.addPageHeaderValue == true ? 'T' : 'F';
        item.addPageFooter = item.addPageFooterValue == true ? 'T' : 'F';
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    dumpToLog () {
        $log.info( 'apqProcessReportTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new ApqProcessReportTypeDomain();
    }
}

export default ApqProcessReportTypeDomain;
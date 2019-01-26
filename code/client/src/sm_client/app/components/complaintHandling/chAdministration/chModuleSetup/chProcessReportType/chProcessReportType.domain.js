// LINT_TAG 65EF6569F7F8334281B5339D1CCABB6483F5D4E618FBA0F9265350FD0C626278
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ChProcessReportTypeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.recordEdited = false;
        this.newRecord = false;
        this.isScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentSelectedRecordOriginalData = {};
        this.chProcessReportTypeGridData = [];
        this.chProcessReportTypeGridResults = [];
        this.mapSource = {};
    }

    updateChProcessReportTypeGridData() {
        if(!this.newRecord) {
            if(this.chProcessReportTypeGridData && this.chProcessReportTypeGridData.length > 0) {
                let rowIndex = this.chProcessReportTypeGridData.findIndex(item => item.chRptType == this.currentSelectedRecordOriginalData.chRptType);
                if(rowIndex != -1) {
                    this.chProcessReportTypeGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if(this.chProcessReportTypeGridResults && this.chProcessReportTypeGridResults.length > 0) {
                let rowIndex = this.chProcessReportTypeGridResults.findIndex(item => item.chRptType == this.currentSelectedRecordOriginalData.chRptType);
                if(rowIndex != -1) {
                    this.chProcessReportTypeGridResults[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.chProcessReportTypeGridData.push(this.currentSelectedRecordOriginalData);
            this.chProcessReportTypeGridResults.push(this.currentSelectedRecordOriginalData);
        }
        this.createMapSource();
    }

    convertDataForUi(item) {
        item.showIdentificationValue = item.showIdentification == 'T' ? true : false;
        item.showProductValue = item.showProduct == 'T' ? true : false;
        item.showBlankProductValue = item.showBlankProduct == 'T' ? true : false;
        item.showComplaintValue = item.showComplaint == 'T' ? true : false;
        item.showBlankComplaintValue = item.showBlankComplaint == 'T' ? true : false;
        item.showEvaluationValue = item.showEvaluation == 'T' ? true : false;
        item.showBlankEvaluationValue = item.showBlankEvaluation == 'T' ? true : false;
        item.showApprovalsValue = item.showApprovals == 'T' ? true : false;
        item.showBlankApprovalValue = item.showBlankApproval == 'T' ? true : false;
        item.showCauseCaValue = item.showCauseCa == 'T' ? true : false;
        item.showBlankCauseCaValue = item.showBlankCauseCa == 'T' ? true : false;
        item.showClosureValue = item.showClosure == 'T' ? true : false;
        item.showBlankClosureValue = item.showBlankClosure == 'T' ? true : false;
        item.showActionHistValue = item.showActionHist == 'T' ? true : false;
        item.showAuthorValue = item.showAuthor == 'T' ? true : false;
        item.showAuthorTitleValue = item.showAuthorTitle == 'T' ? true : false;
        item.showClosingValue = item.showClosing == 'T' ? true : false;
        item.addPageFooterValue = item.addPageFooter == 'T' ? true : false;
        item.addPageHeaderValue = item.addPageHeader == 'T' ? true : false;
        item.showReportTitleValue = item.showReportTitle == 'T' ? true : false;
        item.showAttentionValue = item.showAttention == 'T' ? true : false;
        item.showIntroductionValue = item.showIntroduction == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.showIdentification = item.showIdentificationValue == true ? 'T' : 'F';
        item.showProduct = item.showProductValue == true ? 'T' : 'F';
        item.showBlankProduct = item.showBlankProductValue == true ? 'T' : 'F';
        item.showComplaint = item.showComplaintValue == true ? 'T' : 'F';
        item.showBlankComplaint = item.showBlankComplaintValue == true ? 'T' : 'F';
        item.showEvaluation = item.showEvaluationValue == true ? 'T' : 'F';
        item.showBlankEvaluation = item.showBlankEvaluationValue == true ? 'T' : 'F';
        item.showApprovals = item.showApprovalsValue == true ? 'T' : 'F';
        item.showBlankApproval = item.showBlankApprovalValue == true ? 'T' : 'F';
        item.showCauseCa = item.showCauseCaValue == true ? 'T' : 'F';
        item.showBlankCauseCa = item.showBlankCauseCaValue == true ? 'T' : 'F';
        item.showClosure = item.showClosureValue == true ? 'T' : 'F';
        item.showBlankClosure = item.showBlankClosureValue == true ? 'T' : 'F';
        item.showActionHist = item.showActionHistValue == true ? 'T' : 'F';
        item.showAuthor = item.showAuthorValue == true ? 'T' : 'F';
        item.showAuthorTitle = item.showAuthorTitleValue == true ? 'T' : 'F';
        item.showClosing = item.showClosingValue == true ? 'T' : 'F';
        item.addPageFooter = item.addPageFooterValue == true ? 'T' : 'F';
        item.addPageHeader = item.addPageHeaderValue == true ? 'T' : 'F';
        item.showReportTitle = item.showReportTitleValue == true ? 'T' : 'F';
        item.showAttention = item.showAttentionValue == true ? 'T' : 'F';
        item.showIntroduction = item.showIntroductionValue == true ? 'T' : 'F';
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.chProcessReportTypeGridData.slice(),
            paginate: false
        });
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }

    dumpToLog () {
        $log.info( 'chProcessReportTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new ChProcessReportTypeDomain();
    }
}

export default ChProcessReportTypeDomain;
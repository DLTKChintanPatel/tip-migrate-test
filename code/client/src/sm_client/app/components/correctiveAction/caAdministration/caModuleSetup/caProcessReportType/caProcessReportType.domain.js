// LINT_TAG C9DCD2138B1D857F4E6B0A04AE0D5B4084BF81367AD686ACD73D82623CF00518
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CaProcessReportTypeDomain {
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
        this.caProcessReportTypeGridData = [];
        this.caProcessReportTypeGridResults = [];
        this.mapSource = {};
    }

    updateCaProcessReportTypeGridData() {
        if(!this.newRecord) {
            if(this.caProcessReportTypeGridData && this.caProcessReportTypeGridData.length > 0) {
                let rowIndex = this.caProcessReportTypeGridData.findIndex(item => item.caRptType == this.currentSelectedRecordOriginalData.caRptType);
                if(rowIndex != -1) {
                    this.caProcessReportTypeGridData[rowIndex] = this.currentSelectedRecordOriginalData;
                    this.createMapSource();
                }
            }
            if(this.caProcessReportTypeGridResults && this.caProcessReportTypeGridResults.length > 0) {
                let rowIndex = this.caProcessReportTypeGridResults.findIndex(item => item.caRptType == this.currentSelectedRecordOriginalData.caRptType);
                if(rowIndex != -1) {
                    this.caProcessReportTypeGridResults[rowIndex] = this.currentSelectedRecordOriginalData;
                }
            }
        } else {
            this.caProcessReportTypeGridData.push(this.currentSelectedRecordOriginalData);
            this.caProcessReportTypeGridResults.push(this.currentSelectedRecordOriginalData);
            this.createMapSource();
        }
    }

    convertDataForUi(item) {
        item.showDiscrepancyValue = item.showDiscrepancy == 'T' ? true : false;
        item.showCauseCaValue = item.showCauseCa == 'T' ? true : false;
        item.showApprovalsValue = item.showApprovals == 'T' ? true : false;
        item.showFollowupValue = item.showFollowup == 'T' ? true : false;
        item.showClosureValue = item.showClosure == 'T' ? true : false;
        item.showActionHistValue = item.showActionHist == 'T' ? true : false;
        item.showPartCostValue = item.showPartCost == 'T' ? true : false;
        item.showAttentionValue = item.showAttention == 'T' ? true : false;
        item.showReportTitleValue = item.showReportTitle == 'T' ? true : false;
        item.showIntroMtsnValue = item.showIntroMtsn == 'T' ? true : false;
        item.showCloseMtsnValue = item.showCloseMtsn == 'T' ? true : false;
        item.showAuthorValue = item.showAuthor == 'T' ? true : false;
        item.showAuthTileValue = item.showAuthTile == 'T' ? true : false;
        item.showBlankNewValue = item.showBlankNew == 'T' ? true : false;
        item.showBlankWcaValue = item.showBlankWca == 'T' ? true : false;
        item.showBlankWaValue = item.showBlankWa == 'T' ? true : false;
        item.showBlankWflValue = item.showBlankWfl == 'T' ? true : false;
        item.showBlankWclValue = item.showBlankWcl == 'T' ? true : false;
        item.caEnableSupEmailDestValue = item.caEnableSupEmailDest == 'T' ? true : false;
        item.addPageHeaderValue = item.addPageHeader == 'T' ? true : false;
        item.addPageFooterValue = item.addPageFooter == 'T' ? true : false;
    }

    convertDataForServer(item) {
        item.showDiscrepancy = item.showDiscrepancyValue == true ? 'T' : 'F';
        item.showCauseCa = item.showCauseCaValue == true ? 'T' : 'F';
        item.showApprovals = item.showApprovalsValue == true ? 'T' : 'F';
        item.showFollowup = item.showFollowupValue == true ? 'T' : 'F';
        item.showClosure = item.showClosureValue == true ? 'T' : 'F';
        item.showActionHist = item.showActionHistValue == true ? 'T' : 'F';
        item.showPartCost = item.showPartCostValue == true ? 'T' : 'F';
        item.showAttention = item.showAttentionValue == true ? 'T' : 'F';
        item.showReportTitle = item.showReportTitleValue == true ? 'T' : 'F';
        item.showIntroMtsn = item.showIntroMtsnValue == true ? 'T' : 'F';
        item.showCloseMtsn = item.showCloseMtsnValue == true ? 'T' : 'F';
        item.showAuthor = item.showAuthorValue == true ? 'T' : 'F';
        item.showAuthTile = item.showAuthTileValue == true ? 'T' : 'F';
        item.showBlankNew = item.showBlankNewValue == true ? 'T' : 'F';
        item.showBlankWca = item.showBlankWcaValue == true ? 'T' : 'F';
        item.showBlankWa = item.showBlankWaValue == true ? 'T' : 'F';
        item.showBlankWfl = item.showBlankWflValue == true ? 'T' : 'F';
        item.showBlankWcl = item.showBlankWclValue == true ? 'T' : 'F';
        item.caEnableSupEmailDest = item.caEnableSupEmailDestValue == true ? 'T' : 'F';
        item.addPageHeader = item.addPageHeaderValue == true ? 'T' : 'F';
        item.addPageFooter = item.addPageFooterValue == true ? 'T' : 'F';
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.caProcessReportTypeGridData.slice(),
            paginate: false
        });
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    dumpToLog () {
        $log.info( 'caProcessReportTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new CaProcessReportTypeDomain();
    }
}

export default CaProcessReportTypeDomain;
// LINT_TAG 23A08F30A5D34A54DF81A4047FDE4C996362FCE9B2C50B14153CCAC007A0C634
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class SupplierCommAdminService {
    constructor(dataService) {
        this.dataService = dataService;
        this.reset();
    }

    resetCommAdminMemoData() {
        this.commAdminMemoData.addressText = "";
        this.commAdminMemoData.updateAddressText = false;
        this.commAdminMemoData.introText = "";
        this.commAdminMemoData.updateIntroText = false;
        this.commAdminMemoData.trendsText = "";
        this.commAdminMemoData.updateTrendsText = false;
        this.commAdminMemoData.goalsText = "";
        this.commAdminMemoData.updateGoalsText = false;
        this.commAdminMemoData.closeText = "";
        this.commAdminMemoData.updateCloseText = false;
    }

    resetLetterSetupQmData() {
        this.letterSetupQmData.configName = "";
        this.letterSetupQmData.businessUnit = "";
        this.letterSetupQmData.srVendorLetterPk = "";
        this.letterSetupQmData.showPoDelivery = "F";
        this.letterSetupQmData.showPoDeliveryOntime = "F";
        this.letterSetupQmData.showPoDeliveryEarly = "F";
        this.letterSetupQmData.showPoDeliveryLate = "F";
        this.letterSetupQmData.showPoDeliveryOutstanding = "F";
        this.letterSetupQmData.periodsPoDelivery = 12;
    }

    resetCommAdminData() {
        //Main Page Variables
        this.commAdminData.configName = "";
        this.commAdminData.businessUnit = "";

        //Header variables
        this.commAdminData.dfltLinesHeader = "";
        this.commAdminData.showAddressMtsn = "F";
        this.commAdminData.addressMtsn = 0;

        //Introduction Variables
        this.commAdminData.showAttention = "F";
        this.commAdminData.attention = "";
        this.commAdminData.showIntroMtsn = "F";
        this.commAdminData.introMtsn = 0;
        this.commAdminData.showTodaysDate = "F";
        this.commAdminData.showSubjectLine = "F";
        this.commAdminData.subjectLine = "";
        this.commAdminData.showSalutation = "F";
        this.commAdminData.salutation = "";
        this.commAdminData.showReportTitle = "F";
        this.commAdminData.reportTitle = "";
        this.commAdminData.showRangeLbl = "F";
        this.commAdminData.rangeLbl = "";
        this.commAdminData.showAddressLbl = "F";
        this.commAdminData.showSupplierLbl = "F";

        // Bodytext Variables
        this.commAdminData.showTrendsMtsn = "F";
        this.commAdminData.trendsMtsn = 0;
        this.commAdminData.showMonthDetail = "F";
        this.commAdminData.showYearMonth = "F";
        this.commAdminData.periodsYearMonth = 12;
        this.commAdminData.showCaSummary = "F";
        this.commAdminData.periodsCaSummary = 12;
        this.commAdminData.showNcSummary = "F";
        this.commAdminData.periodsNcSummary = 12;
        this.commAdminData.showDelvryWindow = "F";
        this.commAdminData.show6MonthTrend = "F";
        this.commAdminData.periods6MonthTrend = 12;
        this.commAdminData.showBlendedRating = "F";
        this.commAdminData.periodsBlendedRating = 12;
        this.commAdminData.showDeliveryDtl = "F";
        this.commAdminData.periodsDeliveryDtl = 12;
        this.commAdminData.showEarly = "F";
        this.commAdminData.showLate = "F";
        this.commAdminData.showOntime = "F";
        this.commAdminData.showGoalsMtsn = "F";
        this.commAdminData.goalsMtsn = 0;

        //Chart Variables
        this.commAdminData.showDelvryChart = "F";
        this.commAdminData.periodsDelvryChart = 12;
        this.commAdminData.prfmChartAvgLbl = "";
        this.commAdminData.showQualityChart = "F";
        this.commAdminData.periodsQualityChart = 12;
        this.commAdminData.useAsPortalDefault = "F";

        //Closing variables
        this.commAdminData.showCompClose = "F";
        this.commAdminData.compClose = "";
        this.commAdminData.showAuthor = "F";
        this.commAdminData.author = "";
        this.commAdminData.showAuthTitle = "F";
        this.commAdminData.authTitle = "";
        this.commAdminData.showCloseMtsn = "F";
        this.commAdminData.closeMtsn = 0;
        this.commAdminData.dfltLinesFooter = "";

        //General varaibles
        this.commAdminData.srVendorLetterPk = "";
        this.commAdminData.revisedBy = "";
        this.commAdminData.revisionDate = "";
        this.commAdminData.showGoalSummary = "F";
    }

    getAvailablePeriods() {
        return [ 1, 3, 6, 12, 24 ];
    }

    getLetterListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'configName',
                "caption":   lang.LETTER_SETUP_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption":   lang.REPORT_TITLE,
            },
            {
                "alignment": 'center',
                "dataField": 'attention',
                "caption":   lang.ATTENTION_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'subjectLine',
                "caption":   lang.SUBJECT_LINE,
            },
            {
                "alignment": 'center',
                "dataField": 'salutation',
                "caption":   lang.SALUTATION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }

    getLetterSetupDetails(params, hideLoadPanel = false) {
        return this.dataService.getLetterSetupDetails(params, hideLoadPanel).then(result => result.data);
    }

    getLetterSetupListData(params) {
        return this.dataService.getLetterSetupList(params).then(result => result.data);
    }

    deleteLetterSetup(params) {
        return this.dataService.deleteLetterSetup(params).then(result => result.data);
    }

    saveLetterSetup(params) {
        return this.dataService.saveLetterSetup(params).then(result => result.data);
    }
    checkForDuplicateLetterType(params) {
        return this.dataService.checkForDuplicateLetterType(params).then(result => result.data);
    }

    reset() {
        this.commAdminData = {};
        this.origCommAdminData = {};
        this.letterSetupData = [];
        this.commAdminMemoData = {};
        this.origCommAdminMemoData = {};
        this.letterSetupQmData = {};
        this.origLetterSetupQmData = {};
        this.addLetter = false;
        this.isLetterUpdated = true;
        this.isLetterReadOnly = true;
        this.origIsLetterReadOnly = true;
        this.resetCommAdminData();
        this.resetCommAdminMemoData();
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierCommAdminService(dataService);
    }
}
SupplierCommAdminService.factory.$inject = [ 'dataService' ];
export default SupplierCommAdminService;
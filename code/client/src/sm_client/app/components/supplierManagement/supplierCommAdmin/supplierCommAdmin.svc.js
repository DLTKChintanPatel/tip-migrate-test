'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierCommAdminService {

    constructor(dataService) {
        this.dataService = dataService;
        this.commAdminData = {};
        this.resetCommAdminData();
    }

    resetCommAdminData()
    {
        //Main Page Variables
        this.commAdminData.letterSetupType = "";
        this.commAdminData.businessUnit = "";

        //Header variables
        this.commAdminData.headerLines = "";
        this.commAdminData.showAddressLines = true;
        this.commAdminData.addressLines = "";

        //Introduction Variables
        this.commAdminData.showAttenLines = true;
        this.commAdminData.attenLines = "";
        this.commAdminData.showIntroText = true;
        this.commAdminData.introText = "";
        this.commAdminData.showDate = true;
        this.commAdminData.showSubjectLine = true;
        this.commAdminData.subjectLine = "";
        this.commAdminData.showSalutation = true;
        this.commAdminData.salutation = "";
        this.commAdminData.showReportTitle = true;
        this.commAdminData.reportTitle = "";
        this.commAdminData.showDateRangeLbl = true;
        this.commAdminData.dateRangeLbl = "";
        this.commAdminData.dispSupplierAddress = true;
        this.commAdminData.dispSupplierBefore = true;

        // Bodytext Variables
        this.commAdminData.showTrendsPara = false;
        this.commAdminData.trendsPara = '';
        this.commAdminData.showDevWindow = false;
        this.commAdminData.showCurrMonthDetail = false;
        this.commAdminData.showYearMonth = false;
        this.commAdminData.showCorrAction = false;
        this.commAdminData.showNonconSumm = false;
        this.commAdminData.showBlendedRating = false;
        this.commAdminData.showMonthRating = false;
        this.commAdminData.showRecDetails = false;
        this.commAdminData.showPODetails = false;
        this.commAdminData.addGoals = false;
        this.commAdminData.yearMonth = "";
        this.commAdminData.correctAction = "";
        this.commAdminData.nonconSummary = "";
        this.commAdminData.monthRating = "";
        this.commAdminData.blendedRating = "";
        this.commAdminData.recDetails = "";
        this.commAdminData.poDetails = "";

        //Chart Variables
        this.commAdminData.showDelPerformChart = false;
        this.commAdminData.delPerformChart = "";
        this.commAdminData.performChartLabel = "";
        this.commAdminData.showQualPerformChart = false;
        this.commAdminData.qualPerformChart = "";
        this.commAdminData.useAsDefaltLetter = false;

        //Closing variables
        this.commAdminData.showCompClose = false;
        this.commAdminData.compClose = "";
        this.commAdminData.showAuthor = false;
        this.commAdminData.author = "";
        this.commAdminData.showAuthorTitle = false;
        this.commAdminData.authorTitle = "";
        this.commAdminData.showClosing = false;
        this.commAdminData.closing = "";
        this.commAdminData.footerLines = 0;
    }

    getAvailablePeriods(){    
        return ['1', '3', '6', '12', '24'  ]
    }

    getCommAdminData(params){
        //Need letter setup Type 
        // BusinessUnit

    }

    getLetterListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'letterSetupType',
                caption: lang.LETTER_SETUP_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'reportTitle',
                caption: lang.REPORT_TITLE,
            },
            {
                alignment: 'center',
                dataField: 'attentionLine',
                caption: lang.ATTENTION_LINE
            },
            {
                alignment: 'center',
                dataField: 'subjectLine',
                caption: lang.SUBJECT_LINE,
            },
            {
                alignment: 'center',
                dataField: 'salutation',
                caption: lang.SALUTATION,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }

    getSpecificRemarks(params){
        //Needs 
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        params.moduleType = "SR";
        params.rStatus = "R";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getSQMData(params) {
        // TODO make call;
        return [];
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierCommAdminService(dataService);
    }

}
SupplierCommAdminService.factory.$inject = ['dataService'];
export default SupplierCommAdminService;
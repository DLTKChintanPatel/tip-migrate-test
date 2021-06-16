// LINT_TAG D2E079B0E18A43CE1A96B1F0E1B272BC46231838130538C7662170E611499725
'use strict';

class RskProcessReportTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskProcessReportList(params) {
        return this.dataService.getRskProcessReportList(params).then(result => result.data);
    }

    getRskProcessReportTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'rskRptType',
                "caption":   lang.REPORT_SETUP_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'rskRptTypeOrder',
                "caption":   lang.REPORT_SETUP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'showReportTitle',
                "caption":   lang.SHOW_REPORT_TITLE_APP
            },
            {
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption":   lang.SHOW_REPORT_TITLE
            },
            {
                "alignment": 'center',
                "dataField": 'showAttention',
                "caption":   lang.SHOW_ATTENTION_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'attention',
                "caption":   lang.ATTENTION_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'showIntroMtsn',
                "caption":   lang.SHOW_INTRODUCTION_APP
            },
            {
                "alignment": 'center',
                "dataField": 'dfltLinesHeader',
                "caption":   lang.LINES_AFTER_TITLE
            },
            {
                "alignment": 'center',
                "dataField": 'dfltLinesBody',
                "caption":   lang.LINES_AFTER_BODY
            },
            {
                "alignment": 'center',
                "dataField": 'dfltLinesFooter',
                "caption":   lang.LINES_AFTER_CLOSE
            },
            {
                "alignment": 'center',
                "dataField": 'showProcessing',
                "caption":   lang.SHOW_PROCESSING
            },
            {
                "alignment": 'center',
                "dataField": 'showApprovals',
                "caption":   lang.SHOW_APPROVALS
            },
            {
                "alignment": 'center',
                "dataField": 'showClosure',
                "caption":   lang.SHOW_CLOSURE
            },
            {
                "alignment": 'center',
                "dataField": 'showActionHist',
                "caption":   lang.SHOW_ACTION_HISTORY
            },
            {
                "alignment": 'center',
                "dataField": 'showCloseMtsn',
                "caption":   lang.SHOW_CLOSING
            },
            {
                "alignment": 'center',
                "dataField": 'showAuthor',
                "caption":   lang.SHOW_AUTHOR_APP
            },
            {
                "alignment": 'center',
                "dataField": 'author',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'showAuthTitle',
                "caption":   lang.SHOW_AUTHORS_TITLE_APP
            },
            {
                "alignment": 'center',
                "dataField": 'authTitle',
                "caption":   lang.SHOW_AUTHORS_TITLE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new RskProcessReportTypeListService(dataService);
    }
}

RskProcessReportTypeListService.factory.$inject = [ 'dataService' ];
export default RskProcessReportTypeListService;
// LINT_TAG 14E7D76F05C2A198B26F347643099DC1E69598926EC145937C3B1159776F6191
'use strict';

class ChProcessReportTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChProcessReportList(params) {
        return this.dataService.getChProcessReportList(params).then(result => result.data);
    }

    getChProcessReportTypeListGridColumns(lang) {
        let columns = [
            {            
                 alignment: 'center',
                 dataField: 'chRptType',
                 caption: lang.REPORT_SETUP_TYPE
             },
             {            
                 alignment: 'center',
                 dataField: 'chRptTypeOrder',
                 caption: lang.REPORT_SETUP_ORDER
             },
             {            
                 alignment: 'center',
                 dataField: 'showReportTitle',
                 caption: lang.SHOW_REPORT_TITLE_APP
             },
             {            
                 alignment: 'center',
                 dataField: 'reportTitle',
                 caption: lang.REPORT_TITLE
             },
             {            
                 alignment: 'center',
                 dataField: 'chRptIntExt',
                 caption: lang.REPORT_OPTION
             },
             {            
                 alignment: 'center',
                 dataField: 'showAttention',
                 caption: lang.SHOW_ATTENTION_LINE
             },
             {            
                 alignment: 'center',
                 dataField: 'attention',
                 caption: lang.ATTENTION_LINE
             },
             {            
                 alignment: 'center',
                 dataField: 'showIntroduction',
                 caption: lang.SHOW_INTRODUCTION_APP
             },
             {            
                 alignment: 'center',
                 dataField: 'dfltLinesHeader',
                 caption: lang.BLANK_LINES_IN_HEADER
             },
             {            
                 alignment: 'center',
                 dataField: 'dfltLinesBody',
                 caption: lang.BLANK_LINES_IN_BODY
             },
             {            
                 alignment: 'center',
                 dataField: 'dfltLinesFooter',
                 caption: lang.BLANK_LINES_IN_FOOTER
             },
             {            
                 alignment: 'center',
                 dataField: 'showIdentification',
                 caption: lang.SHOW_IDENTIFICATION
             },
             {            
                 alignment: 'center',
                 dataField: 'showProduct',
                 caption: lang.SHOW_PRODUCT
             },
             {            
                 alignment: 'center',
                 dataField: 'showComplaint',
                 caption: lang.SHOW_COMPLAINT
             },
             {            
                 alignment: 'center',
                 dataField: 'showEvaluation',
                 caption: lang.SHOW_EVALUATION
             },
             {            
                 alignment: 'center',
                 dataField: 'showCauseCa',
                 caption: lang.SHOW_CAUSE
             },
             {            
                 alignment: 'center',
                 dataField: 'showApprovals',
                 caption: lang.SHOW_APPROVALS
             },
             {            
                 alignment: 'center',
                 dataField: 'showClosure',
                 caption: lang.SHOW_CLOSURE
             },
             {            
                 alignment: 'center',
                 dataField: 'showActionHist',
                 caption: lang.SHOW_ACTION_HISTORY
             },
             {            
                 alignment: 'center',
                 dataField: 'showAuthor',
                 caption: lang.SHOW_AUTHOR
             },
             {            
                 alignment: 'center',
                 dataField: 'author',
                 caption: lang.AUTHOR
             },
             {            
                 alignment: 'center',
                 dataField: 'showAuthorTitle',
                 caption: lang.SHOW_REPORT_TITLE_APP
             },
             {            
                 alignment: 'center',
                 dataField: 'authorTitle',
                 caption: lang.AUTHORS_TITLE
             },
             {            
                 alignment: 'center',
                 dataField: 'showClosing',
                 caption: lang.SHOW_CLOSING
             },
             {            
                 alignment: 'center',
                 dataField: 'showBlankProduct',
                 caption: lang.SHOW_BLANK_PRODUCT
             },
             {            
                 alignment: 'center',
                 dataField: 'showBlankComplaint',
                 caption: lang.SHOW_BLANK_COMPLAINT
             },
             {            
                 alignment: 'center',
                 dataField: 'showBlankEvaluation',
                 caption: lang.SHOW_BLANK_EVALUATION
             },
             {            
                 alignment: 'center',
                 dataField: 'showBlankCauseCa',
                 caption: lang.SHOW_BLANK_CAUSE_CORRECTIVE_ACTION
             },
             {            
                 alignment: 'center',
                 dataField: 'showBlankClosure',
                 caption: lang.SHOW_BLANK_CLOSURE
             },
             {            
                 alignment: 'center',
                 dataField: 'showBlankApproval',
                 caption: lang.SHOW_BLANK_APPROVAL
             },
             {            
                 alignment: 'center',
                 dataField: 'businessUnit',
                 caption: lang.BUSINESS_UNIT
             }
         ]
         return columns;
    }

    static factory(dataService) {
        return new ChProcessReportTypeListService(dataService);
    }
}

ChProcessReportTypeListService.factory.$inject = ['dataService'];
export default ChProcessReportTypeListService;
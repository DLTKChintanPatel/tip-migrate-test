// LINT_TAG 6A839B4CDBD5326E2641C8B417DB8EFF7320096524355D31FF0EF1C31B79DEED
'use strict';

class ApqProcessReportTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getApqProcessReportList(params) {
        return this.dataService.getApqProcessReportList(params).then(result => result.data);
    }

    getApqProcessReportTypeListGridColumns(lang) {
        let columns = [
            {            
                 alignment: 'center',
                 dataField: 'caRptType',
                 caption: lang.REPORT_SETUP_TYPE
             },
             {            
                 alignment: 'center',
                 dataField: 'caRptTypeOrder',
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
                 caption: lang.SHOW_REPORT_TITLE
             },
             {            
                 alignment: 'center',
                 dataField: 'caRptIntExt',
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
                 dataField: 'showIntroMtsn',
                 caption: lang.SHOW_INTRODUCTION_APP
             },
             {            
                 alignment: 'center',
                 dataField: 'dfltLinesHeader',
                 caption: lang.LINES_AFTER_TITLE
             },
             {            
                 alignment: 'center',
                 dataField: 'dfltLinesBody',
                 caption: lang.LINES_AFTER_BODY
             },
             {            
                 alignment: 'center',
                 dataField: 'dfltLinesFooter',
                 caption: lang.LINES_AFTER_CLOSE
             },
             {            
                 alignment: 'center',
                 dataField: 'showProcessing',
                 caption: lang.SHOW_PROCESSING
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
                 dataField: 'showCloseMtsn',
                 caption: lang.SHOW_CLOSING
             },
             {            
                 alignment: 'center',
                 dataField: 'showAuthor',
                 caption: lang.SHOW_AUTHOR_APP
             },
             {            
                 alignment: 'center',
                 dataField: 'author',
                 caption: lang.AUTHOR
             },
             {            
                 alignment: 'center',
                 dataField: 'showAuthTitle',
                 caption: lang.SHOW_AUTHORS_TITLE_APP
             },
             {            
                 alignment: 'center',
                 dataField: 'authTitle',
                 caption: lang.SHOW_AUTHORS_TITLE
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
        return new ApqProcessReportTypeListService(dataService);
    }
}

ApqProcessReportTypeListService.factory.$inject = ['dataService'];
export default ApqProcessReportTypeListService;
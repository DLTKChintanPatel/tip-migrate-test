// LINT_TAG 41DD59BC6DE80F57D33A9C70CB288EBF7BA63C5358F55C0C02CF92B178388B5E
'use strict';

class ChLetterTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChLetterTypeList(params) {
        // return new Promise((resolve, reject) => {
        //     resolve({
        //         chLetterTypeList: [
        //             {
        //                 chLetterType: 'AAA',
        //             },
        //             {
        //                 chLetterType: 'BBB',
        //             }
        //         ]
        //     });
        // });
        return this.dataService.getChLetterTypeList(params).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'chLetterType',
            "caption":   lang.LETTER_SETUP_TYPE
        },
        {
            "alignment": 'center',
            "dataField": 'chLetterTypeOrder',
            "caption":   lang.LETTER_SETUP_ORDER
        },
        {
            "alignment": 'center',
            "dataField": 'dfltLinesHeader',
            "caption":   lang.CH_BLANK_LINES_IN_HEADER
        },
        {
            "alignment": 'center',
            "dataField": 'dfltLinesFooter',
            "caption":   lang.CH_BLANK_LINES_IN_FOOTER
        },
        {
            "alignment":          'center',
            "dataField":          'showAddress',
            "caption":            lang.SHOW_ADDRESS,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showAddress');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showReportedBy',
            "caption":            lang.SHOW_REPORTED_BY,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showReportedBy');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showCustomerName',
            "caption":            lang.SHOW_CUSTOMER_NAME,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showCustomerName');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showSalutation',
            "caption":            lang.CH_SHOW_SALUTATION,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showSalutation');
            }
        },
        {
            "alignment": 'center',
            "dataField": 'salutation',
            "caption":   lang.SALUTATION
        },
        {
            "alignment":          'center',
            "dataField":          'showIncident',
            "caption":            lang.SHOW_INCIDENT,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showIncident');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showIntroduction',
            "caption":            lang.CH_SHOW_INTRODUCTION,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showIntroduction');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showComplimentaryClose',
            "caption":            lang.CH_SHOW_COMPLIMENTARY_CLOSE,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showComplimentaryClose');
            }
        },
        {
            "alignment": 'center',
            "dataField": 'complimentaryClose',
            "caption":   lang.COMPLIMENTARY_CLOSE
        },
        {
            "alignment":          'center',
            "dataField":          'showAuthor',
            "caption":            lang.CH_SHOW_AUTHOR,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showAuthor');
            }
        },
        {
            "alignment": 'center',
            "dataField": 'author',
            "caption":   lang.AUTHOR
        },
        {
            "alignment":          'center',
            "dataField":          'showAuthorTitle',
            "caption":            lang.SHOW_AUTHORS_TITLE,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showAuthorTitle');
            }
        },
        {
            "alignment": 'center',
            "dataField": 'authorTitle',
            "caption":   lang.AUTHORS_TITLE
        },
        {
            "alignment":          'center',
            "dataField":          'showSignature',
            "caption":            lang.SHOW_SIGNATURE,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showSignature');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showInvestigationSummary',
            "caption":            lang.SHOW_INVESTIGATION_SUMMARY,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showInvestigationSummary');
            }
        },
        {
            "alignment":          'center',
            "dataField":          'showClosing',
            "caption":            lang.SHOW_CLOSING,
            "calculateCellValue": (data) => {
                return this.booleanToString(data, 'showClosing');
            }
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        ];
        return columns;
    }

    booleanToString(data, property) {
        if (!data) return 'F';
        if (data[property] == 'T' || data[property] == 'F') return data[property];
        return data[property] ? 'T' : 'F';
    }

    static factory(dataService) {
        return new ChLetterTypeListService(dataService);
    }
}

ChLetterTypeListService.factory.$inject = [ 'dataService' ];
export default ChLetterTypeListService;

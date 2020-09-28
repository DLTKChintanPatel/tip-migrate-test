// LINT_TAG FD4E992A19B797076C28ABCA4B0E45BF4AD91DAAA6F4A5F8C973AB58A79DA00
'use strict';

class ApqTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getApqTypeList(params) {
        return this.dataService.getApqTypeList(params).then(result => result.data);
    }

    getApqTypeListCurrentGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'type',
            "caption":   lang.APQ_TYPE
        },
        {
            "alignment": 'center',
            "dataField": 'typeDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'typeOrder',
            "caption":   lang.DISPLAY_ORDER
        },
        {
            "alignment": 'center',
            "dataField": 'typeRev',
            "caption":   lang.REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'string',
            "caption":   lang.DATE_REVISED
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
        return new ApqTypeListService(dataService);
    }
}

ApqTypeListService.factory.$inject = [ 'dataService' ];

export default ApqTypeListService;
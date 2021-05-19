// LINT_TAG 524EC60908DCB7A42CDC73DA97E56EC2DD0424D77D00C440A0A93240727FE849
'use strict';

class FmeTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getFmeTypeList(params) {
        return this.dataService.getFmeTypeList(params).then(result => result.data);
    }

    getFmeTypeListCurrentGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'type',
            "caption":   lang.FME_TYPE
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
        return new FmeTypeListService(dataService);
    }
}

FmeTypeListService.factory.$inject = [ 'dataService' ];

export default FmeTypeListService;
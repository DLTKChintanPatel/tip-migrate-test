// LINT_TAG 424D40C327269BACA68396FD23D83550B955195E9D83ADAD8FBF5916454C2843
'use strict';
import $log from 'hlog';

class AmPassFailCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAmPassFailCodes(params) {
        return this.dataService.getAmPassFailCodes(params).then(result => result.data);
    }

    getAmPfListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'pfCode',
                "caption":   lang.PASS_OR_FAIL_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'pfCodeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'pfCodeStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new AmPassFailCodeListService(dataService);
    }
}

AmPassFailCodeListService.factory.$inject = [ 'dataService' ];

export default AmPassFailCodeListService;

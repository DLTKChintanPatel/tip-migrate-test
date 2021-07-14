// LINT_TAG 467AAB6A58063D961717DC70227DAB7CDD9C6D401F65518C17DB85CE69443439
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
                "format":    'MM/dd/yyyy hh:mm:ss a',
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

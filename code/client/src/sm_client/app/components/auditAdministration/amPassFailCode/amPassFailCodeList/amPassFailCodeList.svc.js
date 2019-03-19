// LINT_TAG 18423BA2B9D6ED2F04E3E369AAF60E638BA2F48D3AB8F432D9173BBB7019A3B7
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
                alignment: 'center',
                dataField: 'pfCode',
                caption: lang.PASS_OR_FAIL_CODE
            },
            {
                alignment: 'center',
                dataField: 'pfCodeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'pfCodeStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new AmPassFailCodeListService(dataService);
    }
}

AmPassFailCodeListService.factory.$inject = ['dataService'];

export default AmPassFailCodeListService;

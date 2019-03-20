// LINT_TAG 386C5E43BF8AE329F3685D6F8D06D3DEC4A49F4B7EC81C8DB64197E13FFA0E71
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

// LINT_TAG D7AB87F55DB829743FD146622248E25B1D5FD2BAE5693A97DA63CB622625DF5A
'use strict';

class RiClauseListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'clauseCode',
                caption: lang.CLAUSE_ID
            },
            {
                alignment: 'center',
                dataField: 'clauseDesc',
                caption: lang.DESCRIPTION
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
        return new RiClauseListService(dataService);
    }
}

RiClauseListService.factory.$inject = ['dataService'];
export default RiClauseListService;

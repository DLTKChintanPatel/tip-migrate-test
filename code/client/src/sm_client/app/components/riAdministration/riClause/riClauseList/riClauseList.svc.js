// LINT_TAG DA94E0D97212D15B9799C715FB5A5835E25E7F4E4269B98BDB3E534B11780DCA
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

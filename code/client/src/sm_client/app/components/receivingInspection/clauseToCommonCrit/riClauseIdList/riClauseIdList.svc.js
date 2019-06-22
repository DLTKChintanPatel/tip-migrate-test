// LINT_TAG 47BC4C3E44C2AA3DAE64BCB2D625A4F232E8652F67E069F8FABE3106B7FC99DC
'use strict';
import $log from 'hlog';

class RiClauseIdListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    

    getClauseListGridColumns(lang) {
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
        ];
        return columns;
    }

    static factory (dataService) {
        return new RiClauseIdListService(dataService);
    }
}

RiClauseIdListService.factory.$inject = ['dataService'];
export default RiClauseIdListService;

			

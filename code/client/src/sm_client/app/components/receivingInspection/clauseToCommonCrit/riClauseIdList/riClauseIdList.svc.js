// LINT_TAG B266C319E1280CE9806B4A2C43A3411F18FD63F3085D0CAD6C52A2C20A193942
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

			

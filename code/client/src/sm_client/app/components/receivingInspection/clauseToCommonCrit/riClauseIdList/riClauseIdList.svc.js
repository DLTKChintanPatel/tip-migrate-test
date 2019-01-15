// LINT_TAG 2DACA8D92AACD7000694CFD7D85635599212A421B90FF496A415A91E3F143B93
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

			

// LINT_TAG A5D6F5E373C39630EC440BCDBEAB7765D83D5347449142762A1D7376872E6355
'use strict';
import $log from 'hlog';

class RiClauseIdListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    

    getCommodityListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.CLAUSE_ID
            }, 
            {
                alignment: 'center',
                dataField: 'commDesc',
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

			

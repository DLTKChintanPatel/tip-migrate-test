// LINT_TAG 46DDA3ACC01D044688743C2D2655CCF9B6C8264FFFC72294CD0A9B998EA79B1
'use strict';
import $log from 'hlog';

class AmCommodityCodeListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    

    getCommodityListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.COMMODITY_CODE,
                sortOrder: 'asc'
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
        return new AmCommodityCodeListService(dataService);
    }
}

AmCommodityCodeListService.factory.$inject = ['dataService'];
export default AmCommodityCodeListService;

			

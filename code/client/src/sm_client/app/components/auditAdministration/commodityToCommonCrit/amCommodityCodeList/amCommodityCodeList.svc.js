// LINT_TAG D7D46738D1C222D67BEA8387F06E55B737C5C6670718BB2F1DFDD0D7ACCE5CE0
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
                caption: lang.COMMODITY_CODE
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

			

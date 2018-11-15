// LINT_TAG F39AF51E0C7A89428650D3D07F5DD947D9762F38F2EE71A7B452428C703CD7DF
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

			

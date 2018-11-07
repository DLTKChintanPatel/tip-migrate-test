// LINT_TAG 72354EB099D6DE6A0419B8557F189419B887A3CB511401A74191BCDC2224AF29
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

			

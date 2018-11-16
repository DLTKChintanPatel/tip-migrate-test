// LINT_TAG D8905241BD552387EB5D4ED074A200146F3B32F50BC463EFCCF5302BCD0C4FD7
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

			

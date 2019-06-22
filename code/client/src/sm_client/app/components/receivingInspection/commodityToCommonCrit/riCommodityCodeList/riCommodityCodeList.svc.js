// LINT_TAG 7EB11B7B806E41AB7938924DBB643D08C6C3AF2E0D5627581B5C5D66FAF8E749
'use strict';
import $log from 'hlog';

class RiCommodityCodeListService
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
        return new RiCommodityCodeListService(dataService);
    }
}

RiCommodityCodeListService.factory.$inject = ['dataService'];
export default RiCommodityCodeListService;

			

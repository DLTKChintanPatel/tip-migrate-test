'use strict';
import $log from 'hlog';

class CommodityToCommonListService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityListGridColumns() {
        let columns = [
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: 'Commodity Code'
            }, 
            {
                alignment: 'center',
                dataField: 'commDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }
        ];
        return columns;
    }
    
    static factory (dataService) {
        return new CommodityToCommonListService(dataService);
    }
}

CommodityToCommonListService.factory.$inject = ['dataService'];
export default CommodityToCommonListService;
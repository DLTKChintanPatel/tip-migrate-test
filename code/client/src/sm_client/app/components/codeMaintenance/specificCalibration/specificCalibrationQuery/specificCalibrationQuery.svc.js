'use strict';
import $log from 'hlog';

class CommodityToCommonQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityList(params){
        return this.dataService.getCommodityList(params).then(result => result.data);
    }
    

    static factory (dataService) {
        return new CommodityToCommonQueryService(dataService);
    }
}

CommodityToCommonQueryService.factory.$inject = ['dataService'];
export default CommodityToCommonQueryService;

			

'use strict';
import $log from 'hlog';

class AmCommodityQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityListForCommToCommonRel(request){
        return this.dataService.getCommodityListForCommToCommonRel(request).then(result => result.data);
    }


    static factory (dataService) {
        return new AmCommodityQueryService(dataService);
    }
}

AmCommodityQueryService.factory.$inject = ['dataService'];
export default AmCommodityQueryService;

			

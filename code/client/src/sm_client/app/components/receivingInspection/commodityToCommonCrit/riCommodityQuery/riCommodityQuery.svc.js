// LINT_TAG EF2CFAB1F169BC87DAFA710E058A287134B49FBD8A64E64B6064B089234750C1
'use strict';
import $log from 'hlog';

class RiCommodityQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityListForCommToCommonRel(request){
        return this.dataService.listCommodityCodes(request).then(result => result.data);
    }


    static factory (dataService) {
        return new RiCommodityQueryService(dataService);
    }
}

RiCommodityQueryService.factory.$inject = ['dataService'];
export default RiCommodityQueryService;

			

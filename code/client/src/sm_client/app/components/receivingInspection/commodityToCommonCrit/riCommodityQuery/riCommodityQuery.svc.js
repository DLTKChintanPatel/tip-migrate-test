// LINT_TAG D34F9E592EEE52825EA2652DD2A36187555FC8C79B65D84A857861D9ED5075D5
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

			

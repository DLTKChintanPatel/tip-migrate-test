// LINT_TAG 52E713359B7F942C9A128223B5279134E57B09CE1384B6545FBC9B9D111A00B4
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

			

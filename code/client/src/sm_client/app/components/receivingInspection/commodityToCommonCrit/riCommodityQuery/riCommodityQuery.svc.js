// LINT_TAG 7BCE0C01BCCC0C8F4E84927A852471E60BA2DEB85B3CC8503186B89247883A8
'use strict';
import $log from 'hlog';

class RiCommodityQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityListForCommToCommonRel(request){
        return this.dataService.getCommodityList(request).then(result => result.data);
    }


    static factory (dataService) {
        return new RiCommodityQueryService(dataService);
    }
}

RiCommodityQueryService.factory.$inject = ['dataService'];
export default RiCommodityQueryService;

			

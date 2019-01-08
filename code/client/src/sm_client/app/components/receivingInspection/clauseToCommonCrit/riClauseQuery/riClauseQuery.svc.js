// LINT_TAG E8E8AD30B5DF8D761671EAD67613CC2EC504E5EC4DF1EE6CCC05E2A09942362E
'use strict';
import $log from 'hlog';

class RiClauseQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityListForCommToCommonRel(request){
        return this.dataService.getCommodityList(request).then(result => result.data);
    }


    static factory (dataService) {
        return new RiClauseQueryService(dataService);
    }
}

RiClauseQueryService.factory.$inject = ['dataService'];
export default RiClauseQueryService;

			

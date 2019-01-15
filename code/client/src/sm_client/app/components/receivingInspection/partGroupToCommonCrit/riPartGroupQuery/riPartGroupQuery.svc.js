// LINT_TAG CA42D5B12C10C48123C45A6EC22DA1095D140458755BF98FF80130762C5C9312
'use strict';
import $log from 'hlog';

class RiPartGroupQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getPartGroupListForPartGroupToCommonRel(request){
        return this.dataService.listPartGroups(request).then(result => result.data);
    }


    static factory (dataService) {
        return new RiPartGroupQueryService(dataService);
    }
}

RiPartGroupQueryService.factory.$inject = ['dataService'];
export default RiPartGroupQueryService;

			

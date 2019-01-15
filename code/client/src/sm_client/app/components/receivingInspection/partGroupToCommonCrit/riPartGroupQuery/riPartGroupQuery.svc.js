// LINT_TAG BC4FB38F2F81D7AA1AAA2C4D51BE8217147CB508C4E8D6D5765688EF6CBFA379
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

			

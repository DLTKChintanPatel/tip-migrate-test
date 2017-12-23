'use strict';
import $log from 'hlog';

class AmPartGroupQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getPartGroupListForPartGroupToCommonRel(request){
        return this.dataService.getPartGroupListForPartGroupToCommonRel(request).then(result => result.data);
    }


    static factory (dataService) {
        return new AmPartGroupQueryService(dataService);
    }
}

AmPartGroupQueryService.factory.$inject = ['dataService'];
export default AmPartGroupQueryService;

			

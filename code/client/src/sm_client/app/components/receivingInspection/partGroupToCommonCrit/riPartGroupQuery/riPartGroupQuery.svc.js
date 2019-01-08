// LINT_TAG 228DF42648F6C23A7D33AF1175DCCEA00F50B63195FB29BE7DEC1352ACB0965B
'use strict';
import $log from 'hlog';

class RiPartGroupQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getPartGroupListForPartGroupToCommonRel(request){
        return this.dataService.getPartGroupListForPartGroupToCommonRel(request).then(result => result.data);
    }


    static factory (dataService) {
        return new RiPartGroupQueryService(dataService);
    }
}

RiPartGroupQueryService.factory.$inject = ['dataService'];
export default RiPartGroupQueryService;

			

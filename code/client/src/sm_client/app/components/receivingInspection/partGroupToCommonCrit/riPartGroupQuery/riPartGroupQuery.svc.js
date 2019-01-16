// LINT_TAG 95748054C1F0DFCB0F6D3B3DC872FD8B0F73A1C3AAB1DB67EA4C5E93183A6A63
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

			

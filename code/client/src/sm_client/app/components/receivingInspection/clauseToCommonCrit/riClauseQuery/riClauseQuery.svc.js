// LINT_TAG 85EAC381A11EDAF0CFC7A2E90F69CFD7674DD981D92894FFE2CBFCF7B79C8EEF
'use strict';
import $log from 'hlog';

class RiClauseQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    listClauseCodes(request){
        return this.dataService.listClauseCodes(request).then(result => result.data);
    }


    static factory (dataService) {
        return new RiClauseQueryService(dataService);
    }
}

RiClauseQueryService.factory.$inject = ['dataService'];
export default RiClauseQueryService;

			

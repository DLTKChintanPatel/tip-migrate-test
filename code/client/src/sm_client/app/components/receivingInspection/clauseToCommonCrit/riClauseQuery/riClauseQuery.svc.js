// LINT_TAG 6978C2C3B761547D878620784A805259773B7A0AAC13BA42B7BB58AE8771B1BA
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

			

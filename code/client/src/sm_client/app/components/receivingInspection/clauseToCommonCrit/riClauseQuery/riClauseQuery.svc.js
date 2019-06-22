// LINT_TAG 60B8EA342EC59E2596317B4DCCD3D13C26CCFFDE3A0CC5381997A1BB86E835D1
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

			

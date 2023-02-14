'use strict';
import $log from 'hlog';

class OperationCodeQueryService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getOperationCodeQueryResult(params){
        return this.dataService.getOperationCodeQueryResult(params).then(result => result.data);
    }

    static factory (dataService) {
        return new OperationCodeQueryService(dataService);
    }
}

OperationCodeQueryService.factory.$inject = ['dataService'];
export default OperationCodeQueryService;

			

'use strict';
import $log from 'hlog';

class OperationCodeDetailsService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new OperationCodeDetailsService(dataService);
    }
}

OperationCodeDetailsService.factory.$inject = ['dataService'];
export default OperationCodeDetailsService;

			

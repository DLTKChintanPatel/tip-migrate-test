'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class OperationCodeService 
{
    constructor(dataService) {
        this.dataService = dataService;
    }
    static factory(dataService){
        return new OperationCodeService(dataService);
    }
}

OperationCodeService.factory.$inject = ['dataService'];
export default OperationCodeService;
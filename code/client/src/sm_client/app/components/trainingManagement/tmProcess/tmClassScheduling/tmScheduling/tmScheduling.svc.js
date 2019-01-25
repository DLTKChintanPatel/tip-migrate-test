// LINT_TAG 5F444A6BC129F6EB24CDEB3F98EA8AA00E2732922D1CC5CA2358DE683F8A17C8
'use strict';
import $log from 'hlog';

class TmSchedulingService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new TmSchedulingService(dataService);
    }
}

TmSchedulingService.factory.$inject = ['dataService'];
export default TmSchedulingService;

			

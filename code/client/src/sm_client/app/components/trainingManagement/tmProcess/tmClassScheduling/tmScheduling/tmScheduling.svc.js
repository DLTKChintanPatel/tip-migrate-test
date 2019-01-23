// LINT_TAG A54C6D96C7F0B1574AE682903D1CA0E21502EA3B0CBF203AF82ECE4FC4A763C1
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

			

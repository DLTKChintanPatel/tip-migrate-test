// LINT_TAG AB896BC85CC546491C37C0F9F42D55C489D63D69043A39DC04C8C60B155D5645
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

			

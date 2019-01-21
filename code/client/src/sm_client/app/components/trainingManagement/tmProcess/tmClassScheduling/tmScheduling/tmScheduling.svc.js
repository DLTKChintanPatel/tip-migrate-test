// LINT_TAG E2CACDE9BB9FCF1E0C0ECB56B5771BD996CB44AB27C90F61276F96153339D192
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

			

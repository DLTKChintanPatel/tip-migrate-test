// LINT_TAG 2CB15D069B215132E06C61EF893B2CB35B852647825F515B35CFBBBE56C6D16C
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

			

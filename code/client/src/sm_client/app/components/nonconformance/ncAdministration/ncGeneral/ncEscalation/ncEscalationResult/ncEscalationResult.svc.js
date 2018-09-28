// LINT_TAG 35C6308764CBFF116307CB1BACD37D58073B7ADD930DFD115A7EB6DA9EF183E0
'use strict';
import $log from 'hlog';

class ncEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }
	

    static factory (dataService) {
        return new ncEscalationResultService(dataService);
    }
}


ncEscalationResultService.factory.$inject = ['dataService'];
export default ncEscalationResultService;
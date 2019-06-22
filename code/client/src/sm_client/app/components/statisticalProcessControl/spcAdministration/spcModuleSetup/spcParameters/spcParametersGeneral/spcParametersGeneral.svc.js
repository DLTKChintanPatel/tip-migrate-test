// LINT_TAG C69383834F533C4EF150103F70BBB308851A3CC6F49D5310D750060CE5557D0C
'use strict';

class SpcParametersGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new SpcParametersGeneralService(dataService);
    }
}

SpcParametersGeneralService.factory.$inject = ['dataService'];
export default SpcParametersGeneralService;

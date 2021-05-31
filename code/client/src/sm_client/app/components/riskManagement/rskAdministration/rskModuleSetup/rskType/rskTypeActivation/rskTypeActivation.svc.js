// LINT_TAG BF032F04AA4084D98EF74C0606DC3324F50DF390576159707A689A1FF74F1542
'use strict';

class RskTypeActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RskTypeActivationService(dataService);
    }
}

RskTypeActivationService.factory.$inject = ['dataService'];
export default RskTypeActivationService;
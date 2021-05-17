// LINT_TAG BF032F04AA4084D98EF74C0606DC3324F50DF390576159707A689A1FF74F1542
'use strict';

class ActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ActivationService(dataService);
    }
}

ActivationService.factory.$inject = ['dataService'];
export default ActivationService;
// LINT_TAG B87A08303754C204DED2F70B8D5779981677F5F71067DEA02570E9AB27D414AE
'use strict';

class riLabelService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new riLabelService(dataService);
    }
}

riLabelService.factory.$inject = [ 'dataService' ];
export default riLabelService;

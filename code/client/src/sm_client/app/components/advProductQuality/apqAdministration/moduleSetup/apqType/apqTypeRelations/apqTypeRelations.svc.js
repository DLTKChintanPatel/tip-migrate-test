// LINT_TAG 80C94159B378BD2F21466A7B4378C12E6B38D67B8BB79E3519A72B19D58364B8
'use strict';

class ApqTypeRelationsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ApqTypeRelationsService(dataService);
    }
}

ApqTypeRelationsService.factory.$inject = [ 'dataService' ];
export default ApqTypeRelationsService;
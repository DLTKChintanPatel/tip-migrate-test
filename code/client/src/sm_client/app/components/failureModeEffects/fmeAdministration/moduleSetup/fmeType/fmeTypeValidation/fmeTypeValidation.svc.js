// LINT_TAG D5687629547B485622D0AA9732FED3586AE13787FEE7B23261BD62967FD0DABD
'use strict';

class FmeTypeValidationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new FmeTypeValidationService(dataService);
    }
}

FmeTypeValidationService.factory.$inject = [ 'dataService' ];

export default FmeTypeValidationService;
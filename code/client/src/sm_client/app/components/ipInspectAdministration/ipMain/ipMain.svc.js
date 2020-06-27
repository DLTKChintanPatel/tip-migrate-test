// LINT_TAG C0C9D9C13B16D0DB5BB8D6851067EFE26BC04C14403211C2774A9C597985D0CB
'use strict';

class IpMainService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new IpMainService(dataService);
    }
}

IpMainService.factory.$inject = [ 'dataService' ];

export default IpMainService;

// LINT_TAG C0BA3F70CF37F03BC18591A5FD45CB1119FFBFE79EA2C5348417C2E04B7D033
'use strict';

class gtAssetsCurrentlyInUseService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new gtAssetsCurrentlyInUseService(dataService);
    }
}

gtAssetsCurrentlyInUseService.factory.$inject = [ 'dataService' ];
export default gtAssetsCurrentlyInUseService;
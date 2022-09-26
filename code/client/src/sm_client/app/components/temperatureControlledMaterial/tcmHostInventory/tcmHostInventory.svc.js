// LINT_TAG B5EC843C47EB270021FD09B83A4E760332F376A76C89809E812D7DE33EB3DFE9
'use strict';

class TcmHostInventoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new TcmHostInventoryService(dataService);
    }
}

TcmHostInventoryService.factory.$inject = [ 'dataService' ];
export default TcmHostInventoryService;
// LINT_TAG C81B3EB08A06D5EE83252181166D61B6D97D3298E3874B2E7DC2BDF6098C37C7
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
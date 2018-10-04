// LINT_TAG 1A4CB7B8B5A038FA3F8016BFD68220A6672FBC9368295BE2E3AC920A5B20BDA6
'use strict';

class workOrderTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeQueryService( dataService );
    }
}

workOrderTypeQueryService.factory.$inject = [ 'dataService' ];
export default workOrderTypeQueryService;
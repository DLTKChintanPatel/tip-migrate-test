// LINT_TAG D9FE82B7A8F4E8B3C795149A386A74840EB67B391BF86CD2BF78D24733D31BF3
'use strict';

class ncNcToChRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncNcToChRelationService(dataService);
    }
}

ncNcToChRelationService.factory.$inject = [ 'dataService' ];
export default ncNcToChRelationService;
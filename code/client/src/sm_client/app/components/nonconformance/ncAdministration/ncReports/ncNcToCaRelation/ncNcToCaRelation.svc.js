// LINT_TAG 1DEE8D1F62D1BD0751A8EED745657F0FC34223AC198A341A44514262975A8954
'use strict';

class ncNcToCaRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncNcToCaRelationService(dataService);
    }
}

ncNcToCaRelationService.factory.$inject = [ 'dataService' ];
export default ncNcToCaRelationService;
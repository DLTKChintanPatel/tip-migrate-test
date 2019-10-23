// LINT_TAG 132749B4CA1CE8301F760554969BDCF2EF04F8F0C99F3981ECB20E6A47FF0553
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
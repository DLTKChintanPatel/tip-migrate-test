// LINT_TAG 23239209CE4A2E0A2D21DBAED58E76BA9382D02A5F85DFEE6E5755A7A0784C7C
'use strict';

class CaTypeRelationsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaTypeRelationsService(dataService);
    }
}

CaTypeRelationsService.factory.$inject = ['dataService'];
export default CaTypeRelationsService;
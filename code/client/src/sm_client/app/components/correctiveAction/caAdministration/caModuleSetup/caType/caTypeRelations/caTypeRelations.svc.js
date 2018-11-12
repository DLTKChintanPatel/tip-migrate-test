// LINT_TAG D0F8514A6B71EF18EBF575B8D37058432B57FF0A69C3925E0FF34F50DBD11B02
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
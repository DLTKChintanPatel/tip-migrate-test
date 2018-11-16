// LINT_TAG AD7F29782F4935A53A67813146DBD9712E9AB919EB302C0CDCCB247E9FC95074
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
// LINT_TAG E0E8BAF9EF9129A0820ACE483BE83CAF1E62A1061F608863ADB9353BC9C5459E
'use strict';

class CaTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CaTypeService(dataService);
    }
}

CaTypeService.factory.$inject = ['dataService'];
export default CaTypeService;
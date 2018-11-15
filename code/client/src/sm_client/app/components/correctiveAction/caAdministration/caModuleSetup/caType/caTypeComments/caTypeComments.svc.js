// LINT_TAG 536B6A68228CB5EED1BD729F315BAF83CAF876F1C8DC48F0587B9603A875B11F
'use strict';

class CaTypeCommentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CaTypeCommentsService(dataService);
    }
}

CaTypeCommentsService.factory.$inject = ['dataService'];
export default CaTypeCommentsService;
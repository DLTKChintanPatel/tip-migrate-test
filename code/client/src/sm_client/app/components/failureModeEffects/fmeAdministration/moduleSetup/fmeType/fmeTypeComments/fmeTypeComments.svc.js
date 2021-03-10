// LINT_TAG D1D22AC89724052B70B301E2F7F6C57965F086EA5B17A0BBF167BEC7722D8785
'use strict';

class FmeTypeCommentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new FmeTypeCommentsService(dataService);
    }
}

FmeTypeCommentsService.factory.$inject = [ 'dataService' ];

export default FmeTypeCommentsService;
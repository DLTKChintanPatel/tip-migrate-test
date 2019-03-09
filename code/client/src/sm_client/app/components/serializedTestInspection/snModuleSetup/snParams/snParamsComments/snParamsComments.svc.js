// LINT_TAG 5DFEED7C8C9C6559DE40159D41B167D1CC7D5BE3534789415EBBA52D94F774C0
'use strict';

class snParamsCommentsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new snParamsCommentsService( dataService );
    }
}

snParamsCommentsService.factory.$inject = [ 'dataService' ];
export default snParamsCommentsService;

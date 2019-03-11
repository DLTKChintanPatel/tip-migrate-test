// LINT_TAG 57CACFD59485E24697F5927BFC574BC1ACB9CFFBB8B962195B34165018327980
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

// LINT_TAG D1570AB1B5E089040DE9C019C50DF807F6CE32221A35F9D978FF04FC8B352901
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

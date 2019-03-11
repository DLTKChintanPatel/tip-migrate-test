// LINT_TAG ED14E7C0543EB983995AFA9E862E029A42E5EF2A901043558B2ECB325F596C7B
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

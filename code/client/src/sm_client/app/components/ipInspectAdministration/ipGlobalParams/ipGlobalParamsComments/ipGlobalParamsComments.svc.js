// LINT_TAG 2FAA4510A5BF13A5719358AAE23787B95A8D37D1ECB93F7AE7C3F738312E5A54
'use strict';

class ipGlobalParamsCommentsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ipGlobalParamsCommentsService( dataService );
    }
}

ipGlobalParamsCommentsService.factory.$inject = [ 'dataService' ];
export default ipGlobalParamsCommentsService;

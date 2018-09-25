// LINT_TAG 24FF9BAC9CFCD584FDF61B7CFF193744FBB5BD0B88F9E36E959AF57B6F981F18
'use strict';

class programCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeFormViewService( dataService );
    }
}

programCodeFormViewService.factory.$inject = [ 'dataService' ];
export default programCodeFormViewService;

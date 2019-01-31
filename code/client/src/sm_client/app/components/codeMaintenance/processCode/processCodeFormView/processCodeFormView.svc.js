// LINT_TAG 4ACA7DD2A2AC6B38FD4C1A523B6F20873CD05C80F9D3EA9758A78E38A968F103
'use strict';

class processCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new processCodeFormViewService( dataService );
    }
}

processCodeFormViewService.factory.$inject = [ 'dataService' ];
export default processCodeFormViewService;

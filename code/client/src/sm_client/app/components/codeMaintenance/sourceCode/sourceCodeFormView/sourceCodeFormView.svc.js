// LINT_TAG E09E39D7C57603DF8F343E6BD337C3B507273423A0B8A29950D758A1EDAAE622
'use strict';

class SourceCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new SourceCodeFormViewService( dataService );
    }
}

SourceCodeFormViewService.factory.$inject = [ 'dataService' ];
export default SourceCodeFormViewService;

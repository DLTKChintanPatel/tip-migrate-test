// LINT_TAG 803BBEC05EAF137DF0FD4EEF8AF221CCB9EBAFB441FAF4BD7285811858B55A82
'use strict';

class commodityCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeFormViewService( dataService );
    }
}

commodityCodeFormViewService.factory.$inject = [ 'dataService' ];
export default commodityCodeFormViewService;

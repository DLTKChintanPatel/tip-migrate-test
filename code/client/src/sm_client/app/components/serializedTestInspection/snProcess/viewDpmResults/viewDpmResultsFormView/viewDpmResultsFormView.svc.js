// LINT_TAG EF72513701075143E6CC08BB6ECAD67C54131011CE0C7E0BF3C36B8C7B641BC3
'use strict';

class viewDpmResultsFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new viewDpmResultsFormViewService( dataService );
    }
}

viewDpmResultsFormViewService.factory.$inject = [ 'dataService' ];
export default viewDpmResultsFormViewService;

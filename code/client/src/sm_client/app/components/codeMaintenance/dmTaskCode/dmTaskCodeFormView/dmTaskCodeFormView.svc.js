// LINT_TAG 2EA39D27F427CD4612251499436259AB44AB1678510715FA77F4296D625FC9F3
'use strict';

class dmTaskCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmTaskCodeFormViewService( dataService );
    }
}

dmTaskCodeFormViewService.factory.$inject = [ 'dataService' ];
export default dmTaskCodeFormViewService;
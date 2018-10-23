// LINT_TAG 9794908680B7432728E3AD48BB6D770B206633B9EC90AE20BF60C76B42098B57
'use strict';

class locationCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeFormViewService( dataService );
    }
}

locationCodeFormViewService.factory.$inject = [ 'dataService' ];
export default locationCodeFormViewService;

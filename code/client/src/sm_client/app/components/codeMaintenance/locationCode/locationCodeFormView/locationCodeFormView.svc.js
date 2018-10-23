// LINT_TAG F325AD9FC8BDE4F59BC9D243175CCDD4F2DCFC9E1C7AC0F3CCE7BD035F08E68E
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

// LINT_TAG BCF5CB0C38C05A06D6221B17754CF712942D9785F3976A26434D861E1CD3B7EB
'use strict';

class RiParametersService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RiParametersService( dataService );
    }
}

RiParametersService.factory.$inject = [ 'dataService' ];
export default RiParametersService;
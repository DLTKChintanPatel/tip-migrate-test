// LINT_TAG 10DAD7FD1AAF16BDDDBAAE705796F45416E687A6D68FF5AF498C7E568C934BF7
'use strict';

class SpcParametersService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveSpcSetup(params) {
        return this.dataService.saveSpcSetup(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new SpcParametersService( dataService );
    }
}

SpcParametersService.factory.$inject = [ 'dataService' ];
export default SpcParametersService;

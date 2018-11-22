// LINT_TAG 72183E4CD19DCDB9A43F4BF09E75E333129D9B1F3FC4D9A5C77CD499234B0F92
'use strict';

class RiParametersService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getRiSetup(params) {
        return this.dataService.getRiSetup(params).then(result => result.data);
    }

    createRevision(params) {
        return new  Promise((res,rej)=> {res({})});
    }

    static factory ( dataService ) {
        return new RiParametersService( dataService );
    }
}

RiParametersService.factory.$inject = [ 'dataService' ];
export default RiParametersService;
// LINT_TAG 863052B4E859D1DFECEA753609E98D9C7B704EEE597BB62C2CA74021AF355DC5
'use strict';

class ipTypeParamsActivationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    validateIpTypeExist(request){
        return this.dataService.validateIpTypeExist(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ipTypeParamsActivationService( dataService );
    }
}

ipTypeParamsActivationService.factory.$inject = [ 'dataService' ];
export default ipTypeParamsActivationService;

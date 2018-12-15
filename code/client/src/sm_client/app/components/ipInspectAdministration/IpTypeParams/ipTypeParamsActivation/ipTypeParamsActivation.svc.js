// LINT_TAG B55C499C30C75815A918C2CE737B692B695330763C2019E276B21B6F10FE46FE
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

// LINT_TAG 4AF491130B6BA10272C449EF90A640F632D218A4752336DD76618BBDA062AFF1
'use strict';

class LoginIdService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new LoginIdService( dataService );
    }
}

LoginIdService.factory.$inject = [ 'dataService' ];
export default LoginIdService;

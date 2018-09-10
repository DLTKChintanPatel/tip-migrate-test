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

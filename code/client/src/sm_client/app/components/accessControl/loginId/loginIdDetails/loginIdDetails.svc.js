// LINT_TAG 6F2152CCCE1353D90E1232DF46EE1FA7B1C2FAA0A6CF49142578C723A25E9CB3
'use strict';

class LoginIdDetailsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCountryCodeColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'countryCode',
                caption: lang.COUNTRY_CODE
            },
            {            
                alignment: 'center',
                dataField: 'countryName',
                caption: "Country Name"
            }
        ];
        return columns;
    }
    

    static factory ( dataService ) {
        return new LoginIdDetailsService( dataService );
    }
}

LoginIdDetailsService.factory.$inject = [ 'dataService' ];
export default LoginIdDetailsService;

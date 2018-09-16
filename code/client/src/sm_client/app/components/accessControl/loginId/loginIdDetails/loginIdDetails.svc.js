// LINT_TAG 1ABB0BC2B7F036493EF34DC9233C9B3A6344395657519082ACFCDBA91B91A50C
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

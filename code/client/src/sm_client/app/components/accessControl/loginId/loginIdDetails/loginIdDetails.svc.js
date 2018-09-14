// LINT_TAG BD186B98C7F75C61942A14181B31864DAA787298212D19AE6B3B0D4D95E55D7C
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

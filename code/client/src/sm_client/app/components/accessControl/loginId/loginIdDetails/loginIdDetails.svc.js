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

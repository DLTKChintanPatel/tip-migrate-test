// LINT_TAG A6D23147348BF9DC11B9C838EA1F09D821F71E1AB4E9F1876A2EC5310B49DF9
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

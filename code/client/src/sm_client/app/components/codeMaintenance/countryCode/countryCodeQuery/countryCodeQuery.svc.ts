// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';

class CountryCodeQueryService {
    dataService: any;
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCountryCodeList(params) {
        return this.dataService.getCountryCodeQueryResult(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CountryCodeQueryService( dataService );
    }
}

CountryCodeQueryService.factory.$inject = [ 'dataService' ];
export default CountryCodeQueryService;
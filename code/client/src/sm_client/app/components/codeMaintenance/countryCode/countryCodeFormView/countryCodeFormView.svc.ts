// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';

class CountryCodeFormViewService {
    dataService: any;
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateCountryCode(params) {
        return this.dataService.saveOrUpdateCountryCode(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CountryCodeFormViewService( dataService );
    }
}

CountryCodeFormViewService.factory.$inject = [ 'dataService' ];
export default CountryCodeFormViewService;

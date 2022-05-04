// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';

class CountryCodeService {
    dataService: any;
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateCountryCodeRecord(params) {
         return this.dataService.saveOrUpdateCountryCode(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new CountryCodeService( dataService );
    }
}

CountryCodeService.factory.$inject = [ 'dataService' ];
export default CountryCodeService;
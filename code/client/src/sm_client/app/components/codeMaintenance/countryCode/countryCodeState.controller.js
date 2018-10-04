// LINT_TAG 66F29953F9559229EC1B7D92A557CA72A994904568CA4AE7B37059BDFECB21B
'use strict';
import CountryCodeController from './countryCode.controller'

class CountryCodeStateController extends CountryCodeController {
    constructor(dataService, countryCodeDomain, countryCodeService, $state, $stateParams, $q, $scope, $timeout){
        super('countrycode', countryCodeService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default CountryCodeStateController;
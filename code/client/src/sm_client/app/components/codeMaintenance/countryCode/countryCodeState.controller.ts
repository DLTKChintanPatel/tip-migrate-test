// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import CountryCodeController from './countryCode.controller'

class CountryCodeStateController extends CountryCodeController {
    constructor(dataService, countryCodeDomain, countryCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('countrycode', countryCodeService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default CountryCodeStateController;
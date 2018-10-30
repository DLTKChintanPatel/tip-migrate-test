// LINT_TAG 752CAB46EFB6C8AF409AECAA4A96C773DA29138DB38910C40F3D0603A3F53312
'use strict';
import CountryCodeController from './countryCode.controller'

class CountryCodeStateController extends CountryCodeController {
    constructor(dataService, countryCodeDomain, countryCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('countrycode', countryCodeService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default CountryCodeStateController;
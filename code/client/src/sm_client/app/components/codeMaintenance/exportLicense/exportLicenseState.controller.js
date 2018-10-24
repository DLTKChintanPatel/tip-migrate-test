// LINT_TAG F4849F8096A068FA907BA10A4B0B507E38CCC4883BDA94B24A4912B69E75C9CF
'use strict';
import $log from 'hlog';
import ExportLicenseController from './ExportLicense.controller';

class ExportLicenseStateController extends ExportLicenseController{
      constructor(dataService, exportlicensedomain, exportlicenseservice, $state, $stateParams, $q, $scope, $timeout){
        super('exportlicense', dataService, exportlicensedomain, exportlicenseservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default ExportLicenseStateController;
// LINT_TAG E678C3EFA0EAE8B6A01178F5209816F972157BBA3F18F0013688D5E76A8927D7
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
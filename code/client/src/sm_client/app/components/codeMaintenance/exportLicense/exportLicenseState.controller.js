// LINT_TAG 13AD2BE24B72EFBF64CA748F04986C4D41C5D48313327096BEFC766BCEA466A0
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
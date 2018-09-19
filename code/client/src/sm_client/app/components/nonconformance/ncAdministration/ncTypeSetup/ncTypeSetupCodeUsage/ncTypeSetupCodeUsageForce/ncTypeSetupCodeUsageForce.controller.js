'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';

class ncTypeSetupCodeUsageForceController extends ncTypeSetupController {
    constructor(ncTypeSetupCodeUsageForceService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupCodeUsageForce', dataService, nctypesetupdomain, ncTypeSetupCodeUsageForceService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupCodeUsageForceService = ncTypeSetupCodeUsageForceService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }
    typeSrClassEdit(val){
        this.domain.setNcTypeAndEditedType('typeSrClass', val);
    }
}

export default ncTypeSetupCodeUsageForceController;
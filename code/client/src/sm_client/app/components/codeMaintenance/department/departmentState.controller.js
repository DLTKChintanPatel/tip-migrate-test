// LINT_TAG 3B0571CF4DDBD97C72AF342AEA2E9DBE9681376F6E57C01620515574F92AA7C1
'use strict';
import DepartmentController from './department.controller'

class DepartmentStateController extends DepartmentController {
    constructor(dataService, departmentDomain, departmentService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('department', departmentService, dataService, $state, departmentDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default DepartmentStateController;
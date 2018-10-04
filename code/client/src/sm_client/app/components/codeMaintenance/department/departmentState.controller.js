// LINT_TAG B4329976A8C1A95F53FE61B6197798D277A1EAE0DCE74128FE6A528D8796FC81
'use strict';
import DepartmentController from './department.controller'

class DepartmentStateController extends DepartmentController {
    constructor(dataService, departmentDomain, departmentService, $state, $stateParams, $q, $scope, $timeout){
        super('department', departmentService, dataService, $state, departmentDomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default DepartmentStateController;
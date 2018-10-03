// LINT_TAG 1E7010C984A253F97EBE1958FB3BFD891AEE90FC820BC655DE8C8A06E8AA88C7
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
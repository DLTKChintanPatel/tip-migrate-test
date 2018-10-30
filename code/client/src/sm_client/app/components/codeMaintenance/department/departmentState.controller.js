// LINT_TAG 5DA95B8BBC045FF3D69874B57AE9F0AC8FD972531471B23D8B9D0DD5697A173A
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
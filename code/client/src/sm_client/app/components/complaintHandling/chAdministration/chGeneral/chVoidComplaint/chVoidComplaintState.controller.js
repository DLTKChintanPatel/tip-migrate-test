// LINT_TAG A420021F09A76BF51AEA93488B03E609F804FB15DA061D48B352EBF7E0D85B9D
'use strict';
import ChVoidComplaintController from './chVoidComplaint.controller'

class ChVoidComplaintStateController extends ChVoidComplaintController {
    constructor(dataService, chVoidComplaintDomain, chVoidComplaintService, $state, $stateParams, $q, $scope, $timeout){
        super('chVoidComplaint', chVoidComplaintService, dataService, $state, chVoidComplaintDomain, $stateParams, $q, $scope,$timeout);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default ChVoidComplaintStateController;
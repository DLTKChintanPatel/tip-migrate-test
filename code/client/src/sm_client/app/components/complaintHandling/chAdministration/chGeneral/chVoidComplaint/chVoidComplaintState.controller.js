// LINT_TAG C1538E23A48F0C50B054DE154A5F0AC0CF9557503A462C40499E875A96D32A45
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
// LINT_TAG 8770357818DF78805D332E8B8D0A39C9E31170E8C1B6030DD498726D80A997B2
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
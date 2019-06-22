// LINT_TAG A45CA3B6F33886D08C725172DECBA4DE38E505FDA07FE7C2F7421B5F56047188
'use strict';
import $log from 'hlog';
import DMEscalationController from './dmEscalation.controller';

class DMEscalationStateController extends DMEscalationController {
    constructor(dataService, dmescalationdomain, dmescalationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmEscalation', dmescalationservice, dataService, $state, dmescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default DMEscalationStateController;

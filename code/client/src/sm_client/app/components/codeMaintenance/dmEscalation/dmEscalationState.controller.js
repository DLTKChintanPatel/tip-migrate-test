// LINT_TAG A782928AAD452FB2D58E31E9DFC4CFCE8E4A11615E05AE077BDB626503D66B55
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

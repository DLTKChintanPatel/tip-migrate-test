// LINT_TAG 8F48C94BAADFE26120986A2CA28F792BDF7C97F580A1BA3D277A4DA7446FF186
'use strict';
import $log from 'hlog';
import FMEEscalationController from './fmeEscalation.controller';

class FMEEscalationStateController extends FMEEscalationController {
    constructor(dataService, fmeescalationdomain, fmeescalationservice, $state, $stateParams, $q, $scope, $timeout) {
        super('fmeEscalation', dataService, fmeescalationdomain, fmeescalationservice, $state, $stateParams, $q, $scope, $timeout);
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default FMEEscalationStateController;
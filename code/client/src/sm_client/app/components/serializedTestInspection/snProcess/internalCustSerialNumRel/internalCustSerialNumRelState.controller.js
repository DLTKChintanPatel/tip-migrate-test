// LINT_TAG 9319F60C7293653641B38A71D16A4437A51F8AA1A675675C9F007438E671D0B6
'use strict';
import $log from 'hlog';
import InternalCustSerialNumRelController from './internalCustSerialNumRel.controller';

class InternalCustSerialNumRelStateController extends InternalCustSerialNumRelController {
    constructor(dataService, internalcustserialnumreldomain, internalcustserialnumrelservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('internalCustSerialNumRel', dataService, internalcustserialnumreldomain, internalcustserialnumrelservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default InternalCustSerialNumRelStateController;

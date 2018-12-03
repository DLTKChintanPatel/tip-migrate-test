// LINT_TAG 5936BAFE928EB62912A13A33F3C977B157484FE8ADC07C361AD7B671A9BE67D6
'use strict';
import FindingCodeController from './findingCode.controller'

class FindingCodeStateController extends FindingCodeController {
    constructor(dataService, $state, findingCodeDomain, $stateParams, $q, $scope, $location, $timeout, findingCodeService, messageDialogBoxService) {
        super('findingCode', findingCodeService, dataService, $state, findingCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default FindingCodeStateController;
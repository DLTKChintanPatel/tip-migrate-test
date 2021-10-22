// LINT_TAG A0C75E63D4287F28CFDDBF4DD47652B993379463FAEF5EA043A7BDE961D8ED4B
'use strict';
import CaTypeController from './caType.controller';

class CaTypeStateController extends CaTypeController {
    constructor(dataService, caTypeDomain, caTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('caType', caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default CaTypeStateController;

// LINT_TAG 7371D14B0CB24C204409B66DE1E403A2A5CB265390F036E813CD44318973CAD
'use strict';
import CaTypeController from './caType.controller'

class CaTypeStateController extends CaTypeController {
    constructor(dataService, caTypeDomain, caTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('caType', caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default CaTypeStateController;

// LINT_TAG EF3583BE89AAFDAD8420FAB5D5093B1255561E519CB385AE264F4271FEDE1565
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

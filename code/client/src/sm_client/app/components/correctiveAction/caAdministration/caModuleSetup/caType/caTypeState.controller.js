// LINT_TAG BDD05D7CD9A596D2BD2B704257DA0DCCB85F387DB76C31FCF38C5461B1BAA4C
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

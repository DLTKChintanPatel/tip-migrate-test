// LINT_TAG 8DC4C7D0AED82CDD6DF25DA710B06CA5BF9B516635C62D971C82C0BC09FBFF81
'use strict';
import DmHeaderPageController from './dmHeaderPage.controller'

class DmHeaderPageStateController extends DmHeaderPageController {
    constructor(dataService, dmHeaderPageDomain, dmHeaderPageService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('dmHeaderPage', dmHeaderPageService, dataService, $state, dmHeaderPageDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default DmHeaderPageStateController;

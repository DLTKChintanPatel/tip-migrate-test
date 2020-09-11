// LINT_TAG E1587399AC4A9A530F489C1693A79AE1F5BC786171057C21256D7575560B26C7

import ComponentController from '../components.controller';

class AdvProductQualityController extends ComponentController {
    constructor ( name, dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope, advProductQualityDomain);
        this.domain = advProductQualityDomain;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
    }
}

export default AdvProductQualityController;

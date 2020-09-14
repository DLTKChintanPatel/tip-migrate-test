// LINT_TAG C6C6EBFA60C036E5EC6F1799C9C9D796325BC265C3EB25E7A6D6002307204BBD

import ComponentController from '../components.controller';

class AdvProductQualityController extends ComponentController {
    constructor ( name, dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope, advProductQualityDomain);
        this.domain = advProductQualityDomain;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
    }

    loadCustomElements() {
        return new Promise((res, rej) => {
            res();
        });
    }
}

export default AdvProductQualityController;

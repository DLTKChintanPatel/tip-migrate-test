// LINT_TAG 56AAA0CD9185A3476567DF35434230B04B8AFC51A565B3E5449BE7FB0FCBD77E

import ComponentController from '../components.controller';

class AdvProductQualityController extends ComponentController {
    constructor ( name, dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope, advProductQualityDomain);
        this.domain = advProductQualityDomain;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
    }

    isWebAdminAndFromUiConfig() {
        return (this.userData.isWebAdmin && this.isFromUIConfig);
    }

    loadCustomElements() {
        return new Promise((res, rej) => {
            res();
        });
    }
}

export default AdvProductQualityController;

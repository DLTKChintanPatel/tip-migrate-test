// LINT_TAG 72C14AD2091B51986A2E5AE69536B18E545D65AFFBCA5F0E52E837E8AD62BD9C
'use strict';

import KeywordController from './keyword.controller';

class KeywordStateController extends KeywordController {
    constructor(dataService, $state, $stateParams, $q, $scope,
        keywordDomain, keywordService, $timeout, messageDialogBoxService) {
        super('keyword', dataService, $state, $stateParams, $q, $scope,
            keywordDomain, keywordService, $timeout, messageDialogBoxService);

        this.scope = $scope;
        this.activate();

        this.domain.resetDomain();
    }
    activate() {
        super.activate();
    }
}

export default KeywordStateController;
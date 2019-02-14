'use strict';

import KeywordController from './keyword.controller';

class KeywordStateController extends KeywordController {
    constructor(dataService, $state, $q, $scope,
        keywordDomain, keywordService, $timeout, messageDialogBoxService) {

        super('keyword', dataService, $state, $q, $scope,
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
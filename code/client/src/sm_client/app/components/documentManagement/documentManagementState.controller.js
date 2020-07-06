// LINT_TAG A7E876000FF1F1BFF57924E174250FF839C2233701DFAD502CFBFF67037C2283
'use strict';
import $log from 'hlog';
import DocumentManagementController from './documentManagement.controller';

class DocumentManagementStateController extends DocumentManagementController {
    constructor(dataService, documentManagementdomain, documentManagementservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location) {
        super('documentManagement', dataService, documentManagementdomain, documentManagementservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default DocumentManagementStateController;
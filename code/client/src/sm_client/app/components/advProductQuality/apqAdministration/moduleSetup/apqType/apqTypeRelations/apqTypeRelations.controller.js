// LINT_TAG 902E7D086AA978B03CD300C0045692BA09BBE493C7C4061F3C372063F29C5977
'use strict';

import ApqTypeController from '../apqType.controller';

class ApqTypeRelationsController extends ApqTypeController {
    constructor(apqTypeRelationsService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, apqTypeService, messageDialogBoxService) {
        super("apqTypeRelations", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqTypeRelationsService = apqTypeRelationsService;
    }
}

export default ApqTypeRelationsController;
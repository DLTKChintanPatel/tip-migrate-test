// LINT_TAG AAD2E276B7D57DB9AA8A3A0E641368AB531BA19055E6EF5ABB0DD8AAE8BD4FDD
'use strict';
import $log from 'hlog';
import AdvProductQualityController from '../advProductQuality.controller';

class ApqListController extends AdvProductQualityController {
    constructor ( apqListService, dataService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( 'apqList', dataService, apqListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
    }
}

export default ApqListController;
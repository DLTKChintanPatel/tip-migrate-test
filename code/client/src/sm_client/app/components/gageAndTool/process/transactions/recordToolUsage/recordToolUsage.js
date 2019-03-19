// LINT_TAG 627869AB1C834DD7C17BAA08F2AB96A2D938658D5C03427BFC01C2E19B952EC7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import recordToolUsageComponent from './recordToolUsage.component';
import recordToolUsageService from './recordToolUsage.svc';
import recordToolUsageDomain from './recordToolUsage.domain';
import workOrderFindFormModule from '../../../../common/workOrderFindForm/workOrderFindForm';
import operationFindFormModule from '../../../../common/operationFindForm/operationFindForm';
import workOrderOperationStepsModule from '../../../../common/workOrderOperationStepsFindForm/workOrderOperationStepsFindForm';
import assetNumberFindFormModule from '../../../../common/assetNumberFindForm/assetNumberFindForm';
import messageDialogboxService from '../../../../../components/messageDialogBox/messageDialogBox';

let recordToolUsage = angular.module('app.recordToolUsage', [
    'ui.router',
    'ui.bootstrap',
    workOrderFindFormModule.name,
    operationFindFormModule.name,
    messageDialogboxService.name,
    assetNumberFindFormModule.name,
    workOrderOperationStepsModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.recordtoolusage', {
                'abstract': false,
                'url': '/recordtoolusage',
                'template': '<recordtoolusage></recordtoolusage>'
            });
    })
    .directive('recordtoolusage', recordToolUsageComponent)
    .factory('recordToolUsageService', recordToolUsageService.factory)
    .factory('recordToolUsageDomain', recordToolUsageDomain.factory);
export default recordToolUsage;

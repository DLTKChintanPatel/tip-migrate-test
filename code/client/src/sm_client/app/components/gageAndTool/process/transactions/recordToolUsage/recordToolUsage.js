// LINT_TAG AE8808B353B138ABA3A9FEC03712B90245BA7E90C9B02C5B9C3A86BA9F9AF295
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
import assetNumberFindFormModule from '../../../../common/assetNumberFindForm/assetNumberFindForm';
import messageDialogboxService from '../../../../../components/messageDialogBox/messageDialogBox';

let recordToolUsage = angular.module('app.recordToolUsage', [
    'ui.router',
    'ui.bootstrap',
    workOrderFindFormModule.name,
    operationFindFormModule.name,
    messageDialogboxService.name,
    assetNumberFindFormModule.name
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

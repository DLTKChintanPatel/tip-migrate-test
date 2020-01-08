// LINT_TAG 530545E0D33560F22C955B36F3EE6FBE16D1178DBDF69DBF1440E08A3EA3100F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtPmHistoryComponent from './gtPmHistory.component';
import gtPmHistoryService from './gtPmHistory.svc';

let gtPmHistory = angular.module('app.gtpmhistory', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.gtpmhistory', {
                "url": '/gtpmhistory',
                "template": '<gtpmhistory></gtpmhistory>'
            });
    })
    .directive('gtpmhistory', gtPmHistoryComponent)
    .factory('gtPmHistoryService', gtPmHistoryService.factory);
export default gtPmHistory;

// LINT_TAG B44BF2E94A29E7FD730822F244FB41EBFA38064065743A4E026E482648075DFC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import exportClassificationListComponent from './exportClassificationList.component';
import exportClassificationListService from './exportClassificationList.svc';

let exportClassificationList = angular.module('exportClassificationList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.exportclassification.exportclassificationlist', {
                "url":      '/exportclassificationlist',
                "template": '<exportclassificationlist></exportclassificationlist>'
            });
    })
    .directive('exportclassificationlist', exportClassificationListComponent)
    .factory('exportClassificationListService', exportClassificationListService.factory);

export default exportClassificationList;

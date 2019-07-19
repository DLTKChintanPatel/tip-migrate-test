// LINT_TAG 6E81DB9FF0BFF11C70A69488647758F8BC92D5BC22B696F3A90FE7E85C86DA52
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

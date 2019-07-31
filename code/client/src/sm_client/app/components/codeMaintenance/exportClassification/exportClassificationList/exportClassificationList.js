// LINT_TAG C8499030F6268D7247BD18B59ACCF4580206C01E0370CEA05023B6DC5B537E63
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

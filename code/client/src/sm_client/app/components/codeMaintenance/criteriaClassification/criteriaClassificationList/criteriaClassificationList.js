// LINT_TAG 3F7854164A2A3AC38C73A19BBDD13923E22E567F7517164DB8A7BFD7245484A4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import criteriaClassificationListComponent from './criteriaClassificationList.component';
import criteriaClassificationListService from './criteriaClassificationList.svc';

let criteriaClassificationList = angular.module('criteriaClassificationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.criteriaclassification.criteriaclassificationlist', {
                url: '/criteriaclassificationlist',
                template: '<criteriaclassificationlist></criteriaclassificationlist>'
            });
    })
.directive('criteriaclassificationlist', criteriaClassificationListComponent)
.factory('criteriaClassificationListService', criteriaClassificationListService.factory);

export default criteriaClassificationList;
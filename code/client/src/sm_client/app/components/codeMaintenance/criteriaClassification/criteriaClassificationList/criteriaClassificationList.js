// LINT_TAG CA5CD4DF72885EF3F5B75E3E3B576F93FE50CC476C8E6F91E52D885CC0BFEAD9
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
// LINT_TAG CA2BB7B95053B8388609EC0A9BFFC0BCAED272E7452DD65C93A5FD6DCD7A8DA7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riCriteriaClassificationListComponent from './riCriteriaClassificationList.component';
import riCriteriaClassificationListService from './riCriteriaClassificationList.svc';

let riCriteriaClassificationList = angular.module('riCriteriaClassificationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriaclassification.ricriteriaclassificationlist', {
                url: '/ricriteriaclassificationlist',
                template: '<ricriteriaclassificationlist></ricriteriaclassificationlist>'
            });
    })
.directive('ricriteriaclassificationlist', riCriteriaClassificationListComponent)
.factory('riCriteriaClassificationListService', riCriteriaClassificationListService.factory);

export default riCriteriaClassificationList;
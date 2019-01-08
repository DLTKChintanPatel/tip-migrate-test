// LINT_TAG C69E2633EA77290E5F045F0865D7A5CF5B8DB2E592E843AF5E70402A85A50157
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
// LINT_TAG 3C9222B51EBA14EFBC3DD9D2402B196BF4E38C4349C31FC78655C091508C1C27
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
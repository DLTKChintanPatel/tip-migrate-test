// LINT_TAG AF6C84E48B81A02A508B495D70A30DD20FFFFBF3692D6980AE1079ACB554FF8F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riCriteriaStatusListComponent from './riCriteriaStatusList.component';
import riCriteriaStatusListService from './riCriteriaStatusList.svc';

let riCriteriaStatusList = angular.module('riCriteriaStatusList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriastatus.ricriteriastatuslist', {
                url: '/ricriteriastatuslist',
                template: '<ricriteriastatuslist></ricriteriastatuslist>'
            });
    })
.directive('ricriteriastatuslist', riCriteriaStatusListComponent)
.factory('riCriteriaStatusListService', riCriteriaStatusListService.factory);

export default riCriteriaStatusList;
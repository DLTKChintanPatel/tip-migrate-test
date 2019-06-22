// LINT_TAG 38158224A309308722D4697BFA359360E412FBEF0E718297B7A591D8CA039F86
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import criteriaStatusListComponent from './criteriaStatusList.component';
import criteriaStatusListService from './criteriaStatusList.svc';

let criteriaStatusList = angular.module('criteriaStatusList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.criteriastatus.criteriastatuslist', {
                url: '/criteriastatuslist',
                template: '<criteriastatuslist></criteriastatuslist>'
            });
    })
.directive('criteriastatuslist', criteriaStatusListComponent)
.factory('criteriaStatusListService', criteriaStatusListService.factory);

export default criteriaStatusList;
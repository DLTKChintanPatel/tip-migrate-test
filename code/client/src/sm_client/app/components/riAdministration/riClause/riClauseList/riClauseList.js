// LINT_TAG 6AD1DA4F785686D0A612F48679930F27DFAC299B71416477D7F93F3A121B4BDC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riClauseListComponent from './riClauseList.component';
import riClauseListService from './riClauseList.svc';

let riClauseList = angular.module('riClauseList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riclause.riclauselist', {
                url: '/riclauselist',
                template: '<riclauselist></riclauselist>'
            });
    })
.directive('riclauselist', riClauseListComponent)
.factory('riClauseListService', riClauseListService.factory);

export default riClauseList;
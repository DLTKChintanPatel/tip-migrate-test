// LINT_TAG 2BD1074C035190487CCFA7235C011916799FADCEB046A904D570EF4FDD6E108D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import programCodeListComponent from './programCodeList.component';
import programCodeListService from './programCodeList.svc';

let programCodeList = angular.module('programCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode.programcodelist', {
                url: '/programcodelist',
                template: '<programcodelist></programcodelist>'
            });
    })
.directive('programcodelist', programCodeListComponent)
.factory('programCodeListService', programCodeListService.factory);

export default programCodeList;
// LINT_TAG 4FEB0D7CCF55665D2EF04A45AC3813077F43E74F10B9B48A835E0ADFA12284E6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import departmentQueryComponent from './departmentQuery.component';
import departmentQueryService from './departmentQuery.svc';

let departmentQuery = angular.module('departmentQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.department.departmentquery', {
                url: '/departmentquery',
                template: '<departmentquery></departmentquery>'
            });
    })
.directive('departmentquery', departmentQueryComponent)
.factory('departmentQueryService', departmentQueryService.factory);

export default departmentQuery;
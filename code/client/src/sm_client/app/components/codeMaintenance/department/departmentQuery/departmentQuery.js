// LINT_TAG 8E307F9264FEC4D30B473405E0EA6B07950F9EA41ED49AEEE8B49D6E9600DBB5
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
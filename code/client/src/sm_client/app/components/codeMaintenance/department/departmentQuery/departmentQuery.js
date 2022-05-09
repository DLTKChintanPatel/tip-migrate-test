// LINT_TAG 988D1174D7AB98B3EFB34B9BD4296982516499C8EE3EA98B431DDF35431AFF87
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
                template: '<departmentquery></departmentquery>',
                params: {
                    accessType: null
                },
            });
    })
.directive('departmentquery', departmentQueryComponent)
.factory('departmentQueryService', departmentQueryService.factory);

export default departmentQuery;
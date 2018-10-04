// LINT_TAG FF996F99D46A3CF219A485953C242EFBA09C35AF31707FA1A47AB214BF57ABE4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import departmentFormViewComponent from './departmentFormView.component';
import departmentFormViewService from './departmentFormView.svc';

let departmentFormView = angular.module('departmentFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.department.departmentformview', {
                url: '/departmentformview',
                template: '<departmentformview></departmentformview>'
            });
    })
.directive('departmentformview', departmentFormViewComponent)
.factory('departmentFormViewService', departmentFormViewService.factory);

export default departmentFormView;
// LINT_TAG EBB5C00D41AC0D1FF60F5EC53185F1D01175D0D93ACB6B5010F10B4B8DD0D548
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
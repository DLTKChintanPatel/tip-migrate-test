// LINT_TAG 7FA8CE6A3ADCC00698998DD6B6104B4F1C98F289A1962FC0655DE87A82CE7E3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import programCodeFormViewComponent from './programCodeFormView.component';
import programCodeFormViewService from './programCodeFormView.svc';

let programCodeFormView = angular.module('programCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode.programcodeformview', {
                url: '/programcodeformview',
                template: '<programcodeformview></programcodeformview>'
            });
    })
.directive('programcodeformview', programCodeFormViewComponent)
.factory('programCodeFormViewService', programCodeFormViewService.factory);

export default programCodeFormView;
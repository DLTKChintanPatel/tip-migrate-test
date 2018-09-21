// LINT_TAG 1197F7C6B1B60ECA2F14AA0FEFF84E891A12CD273B6B4FA745CB9706C4C9CA1C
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
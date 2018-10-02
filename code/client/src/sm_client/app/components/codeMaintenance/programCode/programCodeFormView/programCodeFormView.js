// LINT_TAG F407CE4171727E475AC2FF5A549C1A0E4124282040017CB03F4D0875C3D7E8C5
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
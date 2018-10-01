// LINT_TAG C40474B317C59E2DA0FCE0A8C9D4525679DD1A9E05E38FB6A4ACE7100E38E678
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
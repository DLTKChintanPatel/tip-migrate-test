// LINT_TAG B076C4D2651FF02A53A72C9E5D7AA05789F876A6F182C45ABB53F8567308DE88
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import correctiveActionCodeFormViewComponent from './correctiveActionCodeFormView.component';
import correctiveActionCodeFormViewService from './correctiveActionCodeFormView.svc';

let correctiveActionCodeFormView = angular.module('correctiveActionCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.correctiveactioncode.correctiveactioncodeformview', {
                url: '/correctiveactioncodeformview',
                template: '<correctiveactioncodeformview></correctiveactioncodeformview>'
            });
    })
.directive('correctiveactioncodeformview', correctiveActionCodeFormViewComponent)
.factory('correctiveActionCodeFormViewService', correctiveActionCodeFormViewService.factory);

export default correctiveActionCodeFormView;
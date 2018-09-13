// LINT_TAG EF310D65AA808D6F03D890BA2BA267CF5CA2CAAD78635D2BA8CD85191E4DEC9E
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
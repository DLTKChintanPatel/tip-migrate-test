// LINT_TAG FBD293A64C660C05121854B2180C524E99ED65C54F2018E6D823C127FE64B05
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from './../../../grid/grid';
import countryCodeFormViewComponent from './countryCodeFormView.component';
import countryCodeFormViewService from './countryCodeFormView.svc';

let countryCodeFormView = angular.module('countryCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.countrycode.countrycodeformview', {
            url: '/countrycodeformview',
            template: '<countrycodeformview></countrycodeformview>'
        });
})
.directive('countrycodeformview', countryCodeFormViewComponent)
.factory('countryCodeFormViewService', countryCodeFormViewService.factory);

export default countryCodeFormView;
// LINT_TAG 2445D191936E7F9D2B61BCBFF672D97C301B1F3884D59B2CC22CC3B07B2D42A3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import designAuthorityQueryComponent from './designAuthorityQuery.component';
import designAuthorityQueryService from './designAuthorityQuery.svc';

let designAuthorityQuery = angular.module('designAuthorityQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.designauthority.designauthorityquery', {
                url: '/designauthorityquery',
                template: '<designauthorityquery></designauthorityquery>'
            });
    })
.directive('designauthorityquery', designAuthorityQueryComponent)
.factory('designAuthorityQueryService', designAuthorityQueryService.factory);

export default designAuthorityQuery;
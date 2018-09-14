// LINT_TAG 5E3EBCBBE1A7A7A59244D7E9FFB09834F85AB60C0BB0883DA43F0FB14721F34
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
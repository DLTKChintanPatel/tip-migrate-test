// LINT_TAG 9AB6B1032B720134A53D903A7C3B49DCF1D35998C04E8991BA2BBADC80857AC0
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
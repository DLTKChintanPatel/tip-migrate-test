// LINT_TAG C37796762ABBAFFD9D198A2AEDDEEF5527AF7A0CC387671DCAB389787FF0119F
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
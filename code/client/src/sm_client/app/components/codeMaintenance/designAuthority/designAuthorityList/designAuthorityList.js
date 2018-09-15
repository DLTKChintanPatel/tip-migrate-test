// LINT_TAG AAE143260D6D7445B62B1D98B06FA98A4B5AE34927EE1C1D4189FF78A8A6CE8A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import designAuthorityListComponent from './designAuthorityList.component';
import designAuthorityListService from './designAuthorityList.svc';

let designAuthorityList = angular.module('designAuthorityList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.designauthority.designauthoritylist', {
                url: '/designauthoritylist',
                template: '<designauthoritylist></designauthoritylist>'
            });
    })
.directive('designauthoritylist', designAuthorityListComponent)
.factory('designAuthorityListService', designAuthorityListService.factory);

export default designAuthorityList;
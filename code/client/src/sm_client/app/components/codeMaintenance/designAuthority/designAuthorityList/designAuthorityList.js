// LINT_TAG 5A74B053E68802A8FE8FA3AB6D97726A6315F9E884D2C30F3D623453E36755EA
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
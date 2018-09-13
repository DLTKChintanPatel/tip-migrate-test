// LINT_TAG F4A10331738B2AC3DC3E57FA07961696284F1B497A1DABF5A9BF445835BC9EED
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
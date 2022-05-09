// LINT_TAG 2CD045DD357A2023D163434639C2704A9B0159146833E8C752297CB1AAC271E0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
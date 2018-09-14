// LINT_TAG B72AC006F39CFE0C0917609D1C5DF305E1BD23360BBF5ADED85DF78436609F7B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import dispositionCodeQueryComponent from './dispositionCodeQuery.component';
import dispositionCodeQueryService from './dispositionCodeQuery.svc';

let dispositionCodeQuery = angular.module('dispositionCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.dispositioncode.dispositioncodequery', {
                url: '/dispositioncodequery',
                template: '<dispositioncodequery></dispositioncodequery>'
            });
    })
.directive('dispositioncodequery', dispositionCodeQueryComponent)
.factory('dispositionCodeQueryService', dispositionCodeQueryService.factory);

export default dispositionCodeQuery;